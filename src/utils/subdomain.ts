
const ROOT_DOMAIN = process.env.ROOT_DOMAIN || "ediniq.com";

export function getSubdomain(host: string): string | null {
    const hostname = host
        .toLowerCase()
        .split(":")[0]
        .replace(/\.$/, "");


    // Local development
    if (hostname === "localhost" || hostname === "127.0.0.1") {
        return null;
    }

    if (hostname.endsWith(".localhost")) {
        return hostname
            .replace(/\.localhost$/, "")
            .replace(/^www\./, "") || null;
    }

    // Root domain
    if (
        hostname === ROOT_DOMAIN ||
        hostname === `www.${ROOT_DOMAIN}`
    ) {
        return null;
    }

    // Extract subdomain
    if (!hostname.endsWith(`.${ROOT_DOMAIN}`)) {
        return null;
    }

    const subdomain = hostname.slice(
        0,
        -(ROOT_DOMAIN.length + 1)
    );

    // Ignore www prefix
    const normalized = subdomain.replace(/^www\./, "");

    return normalized || null;
}
