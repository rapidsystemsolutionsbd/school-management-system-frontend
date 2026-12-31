"use client";

import { useParams } from "next/navigation";

import { ACCESS_CODES } from "@/features/access/access.codes";
import { RequireAccess } from "@/features/access/components/RequireAccess";
import { RoleEditor } from "@/features/access/components/roles/RoleEditor";

export default function RolePage() {
    const { id } = useParams<{ id: string }>();

    return (
        <RequireAccess code={ACCESS_CODES.viewRoles}>
            <RoleEditor id={id} />
        </RequireAccess>
    );
}
