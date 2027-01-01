"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { useAppSelector } from "@/lib/redux/hooks";

/**
 * The school a super admin is working in, kept in the URL as ?tenantId=. None means "Platform".
 * Everyone else only ever has their own school, and no tenantId is sent for them.
 */
export function useSchoolScope() {
    const user = useAppSelector((state) => state.auth.user);
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const isSuperAdmin = !!user?.isSuperAdmin;
    const platformTenantId = user?.tenantId;

    /** What to send for a record of this school. */
    const scopeOf = (id?: string | null) => (isSuperAdmin && id && id !== platformTenantId ? id : undefined);
    const tenantId = scopeOf(searchParams.get("tenantId"));

    return {
        isSuperAdmin,
        platformTenantId,
        tenantId,
        scopeOf,
        /** A link that keeps the chosen school. */
        withSchool: (href: string) => (tenantId ? `${href}${href.includes("?") ? "&" : "?"}tenantId=${encodeURIComponent(tenantId)}` : href),
        setSchool: (id: string) => {
            const params = new URLSearchParams(searchParams.toString());

            if (id) params.set("tenantId", id);
            else params.delete("tenantId");

            const query = params.toString();
            router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
        },
    };
}
