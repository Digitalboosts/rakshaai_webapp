import { NextRequest, NextResponse } from "next/server";
import { getLocalTokenStatus, hasValidUserSession } from "@/lib/auth/validate-user-session";
import { countPdfPages } from "@/lib/pdf/page-count.server";
import { DOCUMENT_MAX_FILE_SIZE, MAX_PDF_PAGES, pdfPageLimitMessage, PDF_UNREADABLE_MESSAGE } from "@/lib/pdf/limits";

const NEXT_PUBLIC_BACKEND_API_WITHOUT_VERSION = process.env.NEXT_PUBLIC_BACKEND_API_WITHOUT_VERSION;
const API_KEY = process.env.TRUSTFINDER_API_KEY || process.env.BACKEND_API_KEY || "";

/**
 * Pulls a user-safe message out of a backend error body. The vision service
 * returns actionable 4xx messages ("Documents with more than 10 pages are not
 * supported"), and replacing those with a generic string is what made this
 * endpoint look broken to users. 5xx bodies are not forwarded, since those
 * describe our infrastructure rather than the user's file.
 */
function backendErrorMessage(result: unknown): string | null {
    if (!result || typeof result !== "object") return null;
    const body = result as Record<string, unknown>;
    for (const key of ["error", "message", "detail"]) {
        const value = body[key];
        if (typeof value === "string" && value.trim() && value.length <= 300) return value.trim();
    }
    return null;
}

/**
 * Next.js API Route - Document Vision Analysis Proxy
 *
 * Flow: Frontend → /api/document-analyze → External Backend API → Response to Frontend
 * Hides the backend URL/API key from the client and forwards the uploaded file as multipart/form-data.
 */
export async function POST(request: NextRequest) {
    try {
        const token = request.cookies.get("user_token")?.value;
        const authRequired = () =>
            NextResponse.json(
                { error: "Please log in to analyze a document.", code: "AUTH_REQUIRED" },
                { status: 401 }
            );
        if (!token) return authRequired();

        // Previously every upload made an extra backend call (auth/user/profile/)
        // first. The token's expiry is now checked locally (no network call);
        // the full session check only runs if the token can't be decoded, or
        // below if the document service answers 401.
        const tokenStatus = getLocalTokenStatus(token);
        if (tokenStatus === "expired") return authRequired();
        if (tokenStatus === "unknown" && !(await hasValidUserSession(request))) return authRequired();

        const backendBase = (NEXT_PUBLIC_BACKEND_API_WITHOUT_VERSION || "").replace(/^['"]+|['"]+$/g, "");
        if (!backendBase) {
            return NextResponse.json({ error: "Backend API is not configured" }, { status: 500 });
        }

        const incoming = await request.formData();
        const document = incoming.get("document") as File | null;

        if (!document) {
            return NextResponse.json({ error: "Please attach a document to analyze" }, { status: 400 });
        }

        if (document.size > DOCUMENT_MAX_FILE_SIZE) {
            return NextResponse.json({ error: "File is too large. Maximum size is 15MB." }, { status: 400 });
        }

        // Authoritative page limit check. The browser runs the same count before
        // uploading, but that is a convenience and can be skipped or bypassed.
        // An "unavailable" result means our counter failed rather than the file
        // being bad, so the upload goes through and the backend still enforces
        // its own page limit.
        if (document.type === "application/pdf") {
            const count = await countPdfPages(await document.arrayBuffer());
            if (count.status === "unreadable") {
                return NextResponse.json({ error: PDF_UNREADABLE_MESSAGE, code: "PDF_UNREADABLE" }, { status: 400 });
            }
            if (count.status === "ok" && count.pages > MAX_PDF_PAGES) {
                return NextResponse.json(
                    { error: pdfPageLimitMessage(count.pages), code: "PDF_TOO_MANY_PAGES", pages: count.pages, maxPages: MAX_PDF_PAGES },
                    { status: 400 }
                );
            }
        }

        const forwardData = new FormData();
        forwardData.append("document", document);

        const apiUrl = `${backendBase.replace(/\/$/, "")}/trustfinder/api/v0/business/documents/vision-analyze/`;

        const response = await fetch(apiUrl, {
            method: "POST",
            headers: {
                // Do NOT set Content-Type  fetch sets multipart/form-data with the correct boundary
                "x-api-key": API_KEY.replace(/^['"]+|['"]+$/g, ""),
                // Forward the authenticated user's HttpOnly-cookie token from
                // this server-side proxy. It remains inaccessible to client JS.
                Authorization: `Bearer ${token}`,
            },
            body: forwardData,
            cache: "no-store",
        });
        console.log("response:",response)
        const responseText = await response.text();
        let result: unknown;
        try {
            result = responseText ? JSON.parse(responseText) : null;
        } catch {
            result = null;
        }

        // A 401 from the document service doesn't necessarily mean the user's
        // session is over (the UI deliberately treats it as a service error).
        // Only in that case do we check the session, exactly like the old
        // pre-check did, to decide between "log in again" and a service error.
        if (response.status === 401 && tokenStatus === "valid" && !(await hasValidUserSession(request))) {
            return authRequired();
        }

        if (!response.ok || !result) {
            console.error("Document analysis failed:", { status: response.status, body: responseText });
            const status = response.status || 500;
            const passthrough = status >= 400 && status < 500 ? backendErrorMessage(result) : null;
            return NextResponse.json(
                { error: passthrough || "We're having trouble analyzing this document right now. Please try again in a moment." },
                { status }
            );
        }

        return NextResponse.json(result);
    } catch (error) {
        console.error("Error analyzing document:", error);
        return NextResponse.json(
            { error: "Failed to analyze document" },
            { status: 500 }
        );
    }
}
