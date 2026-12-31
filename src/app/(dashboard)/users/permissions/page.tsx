"use client";

import { CustomPermissionForm } from "@/features/access/components/permissions/CustomPermissionForm";
import { RequireAccess } from "@/features/access/components/RequireAccess";

export default function CustomPermissionsPage() {
    return (
        <RequireAccess superAdmin>
            <CustomPermissionForm />
        </RequireAccess>
    );
}
