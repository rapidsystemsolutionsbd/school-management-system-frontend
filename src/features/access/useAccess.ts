"use client";

import { useCallback, useMemo } from "react";

import { useGetMyAccessQuery } from "@/lib/api/accessApi";
import { useAppSelector } from "@/lib/redux/hooks";

/** What the signed-in user may do. The server still checks every request. */
export function useAccess() {
    const user = useAppSelector((state) => state.auth.user);
    const { data, isLoading, error, refetch } = useGetMyAccessQuery(undefined, { skip: !user });

    const codes = useMemo(() => new Set((data?.permissions ?? []).map((code) => code.toLowerCase())), [data]);
    const isSuperAdmin = !!user?.isSuperAdmin;
    const hasFullAccess = isSuperAdmin || !!data?.hasFullAccess;

    const can = useCallback((code: string) => hasFullAccess || codes.has(code.toLowerCase()), [codes, hasFullAccess]);

    return {
        can,
        isSuperAdmin,
        hasFullAccess,
        userId: data?.userId ?? user?.id,
        roleIds: data?.roles.map((role) => role.id) ?? [],
        isLoading: !user || isLoading,
        error,
        refetch,
    };
}

export function useCan(code: string) {
    return useAccess().can(code);
}
