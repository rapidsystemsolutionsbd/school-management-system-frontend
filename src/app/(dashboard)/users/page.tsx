"use client";

import { ACCESS_CODES } from "@/features/access/access.codes";
import { RequireAccess } from "@/features/access/components/RequireAccess";
import { UsersList } from "@/features/access/components/users/UsersList";

export default function UsersPage() {
    return (
        <RequireAccess code={ACCESS_CODES.viewUsers}>
            <UsersList />
        </RequireAccess>
    );
}
