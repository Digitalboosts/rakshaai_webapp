import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";

const CACHE_TAG = "lowest-trust-websites";

export async function GET() {
    try {
        const response = await fetch(
            `${process.env.NEXT_PUBLIC_BACKEND_API_URL}lowest-trust-websites/`,
            {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                },
                // Public, non-user-specific list: reuse for 12 hours instead of hitting
                // the backend on every page view.
                next: { revalidate: 43200, tags: [CACHE_TAG] }, // 12 hours
            }
        );

        if (!response.ok) {
            return NextResponse.json(
                { success: false, error: "Failed to fetch lowest trust websites" },
                { status: response.status }
            );
        }

        const data = await response.json();

        // Next only caches HTTP 200s, but a 200 with success:false would otherwise
        // be served for 12 hours. Drop it so the next visitor refetches.
        if (!data?.success) {
            revalidateTag(CACHE_TAG, { expire: 0 });
            return NextResponse.json(data);
        }

        return NextResponse.json(data, {
            headers: {
                // max-age: the browser reuses it for 1h without asking the server again
                // (no Vercel request). s-maxage: Vercel's CDN keeps it for 12h.
                "Cache-Control": "public, max-age=3600, s-maxage=43200, stale-while-revalidate=3600",
            },
        });
    } catch (error) {
        console.error("Error fetching lowest trust websites:", error);
        return NextResponse.json(
            { success: false, error: "Internal server error" },
            { status: 500 }
        );
    }
}
