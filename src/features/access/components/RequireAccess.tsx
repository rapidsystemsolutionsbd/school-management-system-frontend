"use client";

import type { ReactNode } from "react";

import { Skeleton } from "@/components/common/ui/Skeleton";
import { ErrorState, NoAccess } from "@/components/common/ui/States";
import { useAccess } from "../useAccess";

/** Page guard: shows the page only to users who hold the code (or are super admin). */
export function RequireAccess({ code, superAdmin, children }: { code?: string; superAdmin?: boolean; children: ReactNode }) {
    const access = useAccess();

    if (access.isLoading) return <Skeleton rows={4} />;
    if (access.error && !access.isSuperAdmin) return <ErrorState error={access.error} onRetry={access.refetch} />;
    if ((superAdmin && !access.isSuperAdmin) || (code && !access.can(code))) return <NoAccess />;

    return <>{children}</>;
}
