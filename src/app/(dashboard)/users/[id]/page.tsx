"use client";

import { useParams } from "next/navigation";

import { ACCESS_CODES } from "@/features/access/access.codes";
import { RequireAccess } from "@/features/access/components/RequireAccess";
import { UserDetail } from "@/features/access/components/users/UserDetail";

export default function UserDetailPage() {
    const { id } = useParams<{ id: string }>();

    return (
        <RequireAccess code={ACCESS_CODES.viewUser}>
            <UserDetail id={id} />
        </RequireAccess>
    );
}
