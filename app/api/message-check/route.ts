import { NextRequest, NextResponse } from "next/server";
import { getLocalTokenStatus, hasValidUserSession } from "@/lib/auth/validate-user-session";

const NEXT_PUBLIC_BACKEND_API_URL = process.env.NEXT_PUBLIC_BACKEND_API_URL;

function getBackendApiUrl(path: string) {
    const baseUrl = (NEXT_PUBLIC_BACKEND_API_URL || '').replace(/^['"]+|['"]+$/g, '').replace(/\/?$/, '/');
    return `${baseUrl}${path}`;
}

/**
 * Next.js API Route - Message Scam Check Proxy
 *
 * Forwards a message (with an optional sender number and platform) to the
 * external backend's notification/check-scam/ endpoint. Same proxy pattern
 * as /api/trust-score: hides the backend URL and attaches the session token
 * server-side.
 */
export async function GET(request: NextRequest) {
    try {
        const token = request.cookies.get('user_token')?.value;
        const authRequired = () =>
            NextResponse.json(
                { error: "Please log in to run a scam check.", code: "AUTH_REQUIRED" },
                { status: 401 }
            );
        if (!token) return authRequired();

        // Same as /api/trust-score: the token's expiry is checked locally instead
        // of an extra backend call (auth/user/profile/) on every check. The
        // backend still verifies the token on notification/check-scam/ and a
        // 401 from it is turned into AUTH_REQUIRED below. Only a token that
        // can't be decoded falls back to the network check.
        const tokenStatus = getLocalTokenStatus(token);
        if (tokenStatus === 'expired') return authRequired();
        if (tokenStatus === 'unknown' && !(await hasValidUserSession(request))) return authRequired();

        const phoneNumberParam = request.nextUrl.searchParams.get("phone_number");
        const message = request.nextUrl.searchParams.get("message") ?? "";
        const platform = request.nextUrl.searchParams.get("platform") ?? "";

        const trimmedMessage = typeof message === "string" ? message.trim() : "";
        if (!trimmedMessage) {
            return NextResponse.json({ error: "Message text is required" }, { status: 400 });
        }

        const trimmedPhoneNumber = phoneNumberParam?.trim() ?? "";
        const phoneNumber = trimmedPhoneNumber ? Number(trimmedPhoneNumber) : undefined;
        if (trimmedPhoneNumber && (!/^\d+$/.test(trimmedPhoneNumber) || !Number.isSafeInteger(phoneNumber) || Number(phoneNumber) <= 0)) {
            return NextResponse.json({ error: "A valid phone number is required" }, { status: 400 });
        }

        const trimmedPlatform = platform.trim().toLowerCase();

        const apiUrl = new URL(getBackendApiUrl('notification/check-scam/'));
        if (phoneNumber !== undefined) apiUrl.searchParams.set("phone_number", String(phoneNumber));
        apiUrl.searchParams.set("message", trimmedMessage);
        apiUrl.searchParams.set("platform", trimmedPlatform || "unknown");

        const response = await fetch(apiUrl.toString(), {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
            },
            cache: 'no-store',
        });

        // Backend rejected the token (e.g. revoked/invalid signature): same
        // response the old pre-check gave, so the client redirects to login.
        if (response.status === 401) return authRequired();

        const result = await response.json();

        return NextResponse.json(result, { status: response.status });
    } catch (error) {
        console.error("Error checking message:", error);
        return NextResponse.json(
            { error: "Failed to check message" },
            { status: 500 }
        );
    }
}
