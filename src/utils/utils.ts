'use client';
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
export const getSubdomain = () => {
    const host = window.location.hostname;

    const url = new URL(window.location.href);
    const origin = url.origin;
    const envOrigin = BASE_URL;

    if (origin === envOrigin) return null;

    const parts = host.split(".");
    if (parts[0] === "www") return null;
    return parts.length > 1 ? parts[0] : null;
};
