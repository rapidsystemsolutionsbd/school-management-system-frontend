"use client";

import { useEffect, useMemo } from "react";

import { useGetPermissionCatalogQuery } from "@/lib/api/accessApi";
import { ACCESS_CODES } from "./access.codes";

/** The permission catalog and its "always included" codes. */
export function usePermissionCatalog() {
    const query = useGetPermissionCatalogQuery();
    const defaults = useMemo(() => (query.data ?? []).flatMap((group) => group.permissions.filter((item) => item.isDefault).map((item) => item.code)), [query.data]);

    // In development, report a code in access.codes.ts that the API doesn't list.
    useEffect(() => {
        if (process.env.NODE_ENV === "production" || !query.data) return;

        const listed = new Set(query.data.flatMap((group) => group.permissions.map((item) => item.code.toLowerCase())));
        const missing = Object.values(ACCESS_CODES).filter((code) => !listed.has(code.toLowerCase()));

        if (missing.length) console.warn("Codes missing from GET /access/permissions:", missing);
    }, [query.data]);

    return { ...query, groups: query.data ?? [], defaults };
}
