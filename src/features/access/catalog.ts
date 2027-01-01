"use client";

import { useEffect, useMemo } from "react";

import { useGetPermissionCatalogQuery } from "@/lib/api/accessApi";
import { ACCESS_CODES } from "./access.codes";

/** The permission catalog of one school (none: the platform, or a school admin's own) and its "always included" codes. */
export function usePermissionCatalog(tenantId?: string) {
    // currentData, so that another school's permissions are never shown while these load.
    const { currentData, error, isFetching, refetch } = useGetPermissionCatalogQuery({ tenantId });
    const defaults = useMemo(() => [...new Set((currentData ?? []).flatMap((group) => group.permissions.filter((item) => item.isDefault).map((item) => item.code)))], [currentData]);

    // In development, report a code in access.codes.ts that the API doesn't list.
    useEffect(() => {
        if (process.env.NODE_ENV === "production" || !currentData) return;

        const listed = new Set(currentData.flatMap((group) => group.permissions.map((item) => item.code.toLowerCase())));
        const missing = Object.values(ACCESS_CODES).filter((code) => !listed.has(code.toLowerCase()));

        if (missing.length) console.warn("Codes missing from GET /access/permissions:", missing);
    }, [currentData]);

    return { error, refetch, isLoading: !currentData && isFetching, groups: currentData ?? [], defaults };
}
