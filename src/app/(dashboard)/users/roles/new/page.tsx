"use client";

import { ACCESS_CODES } from "@/features/access/access.codes";
import { RequireAccess } from "@/features/access/components/RequireAccess";
import { RoleEditor } from "@/features/access/components/roles/RoleEditor";

export default function NewRolePage() {
    return (
        <RequireAccess code={ACCESS_CODES.createRole}>
            <RoleEditor />
        </RequireAccess>
    );
}
