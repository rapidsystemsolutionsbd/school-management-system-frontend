
import { NextRequest, NextResponse } from "next/server";
import { getSubdomain } from "./utils/subdomain";


export function proxy(request: NextRequest) {
    const host =
        request.headers.get("x-forwarded-host")?.split(",")[0].trim() ||
        request.headers.get("host") ||
        "";

    const subdomain = getSubdomain(host);

    // Clone incoming request headers
    const requestHeaders = new Headers(request.headers);

    // Remove client-supplied tenant information
    requestHeaders.delete("x-subdomain");
    requestHeaders.delete("x-site-type");

    // Set trusted values
    requestHeaders.set("x-subdomain", subdomain || "");

    if (subdomain === "admin") {
        requestHeaders.set("x-site-type", "admin");
    } else if (subdomain && subdomain !== "api") {
        requestHeaders.set("x-site-type", "school");
    } else {
        requestHeaders.set("x-site-type", "main");
    }

    return NextResponse.next({
        request: {
            headers: requestHeaders,
        },
    });
}

export const config = {
    matcher: [
        "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
    ],
};
