"use client";

import { RequireAccess } from "@/features/access/components/RequireAccess";

export default function EndpointPermissionLayout({ children }: { children: React.ReactNode }) {
    return <RequireAccess superAdmin>{children}</RequireAccess>;
}
