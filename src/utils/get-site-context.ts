
import "server-only";
import { headers } from "next/headers";

export async function getSiteContext() {
    const headersList = await headers();

    return {
        subdomain: headersList.get("x-subdomain") || null,
        siteType: headersList.get("x-site-type") || "main",
    };
}
