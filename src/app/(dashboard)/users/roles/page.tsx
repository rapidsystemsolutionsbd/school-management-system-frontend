"use client";

import { ACCESS_CODES } from "@/features/access/access.codes";
import { RequireAccess } from "@/features/access/components/RequireAccess";
import { RolesList } from "@/features/access/components/roles/RolesList";

export default function RolesPage() {
    return (
        <RequireAccess code={ACCESS_CODES.viewRoles}>
            <RolesList />
        </RequireAccess>
    );
}
