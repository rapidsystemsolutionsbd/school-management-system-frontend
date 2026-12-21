"use client";

import { useState } from "react";
import { KeyRound, Users, ShieldCheck } from "lucide-react";

import { Button } from "@/components/common/buttons";
import { DataTable, type TableColumn } from "@/components/common/tables";

import AddUserPermission from "./AddUserPermission";

import type { IGrantUserPermissionRequest, IUserPermission, IUserPermissionForm } from "./user-permission.types";
import { defaultPagination } from "../../configuration/year-setup/year-setup.constants";

const initialUserPermissions: IUserPermission[] = [
    {
        id: "assignment-001",
        userId: "user-001",
        permissionId: "permission-001",
        grantedBy: "system",
        grantedAt: "2026-09-27T13:45:00Z",
    },
    {
        id: "assignment-002",
        userId: "user-002",
        permissionId: "permission-002",
        grantedBy: "system",
        grantedAt: "2026-09-28T09:15:00Z",
    },
    {
        id: "assignment-003",
        userId: "user-001",
        permissionId: "permission-003",
        grantedBy: "admin",
        grantedAt: "2026-09-29T10:30:00Z",
    },
];

const users = [
    { name: "Rahim Ahmed", id: "user-001" },
    { name: "Karim Hasan", id: "user-002" },
    { name: "Nusrat Jahan", id: "user-003" },
];

const permissions = [
    { name: "Students.View", id: "permission-001" },
    { name: "Students.Create", id: "permission-002" },
    { name: "Courses.View", id: "permission-003" },
    { name: "Courses.Create", id: "permission-004" },
];

const userNames: Record<string, string> = Object.fromEntries(users.map((user) => [user.id, user.name]));

const permissionNames: Record<string, string> = Object.fromEntries(permissions.map((permission) => [permission.id, permission.name]));

export default function UserPermissionPage() {
    const [page, setPage] = useState(defaultPagination.page);
    const [pageSize, setPageSize] = useState(defaultPagination.pageSize);

    // const { data: feeHeadsData } = useGetAllFeeHeadsQuery({
    //     page,
    //     pageSize,
    // });

    const pagination = {
        ...(defaultPagination),
        page,
        pageSize,
        onPageChange: setPage,
        onPageSizeChange: (size: number) => {
            setPageSize(size);
            setPage(1);
        },
    };
    const [userPermissions, setUserPermissions] = useState<IUserPermission[]>(initialUserPermissions);

    const [openModal, setOpenModal] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleGrantPermission = (data: IUserPermissionForm) => {
        const request: IGrantUserPermissionRequest = {
            userId: data.userId,
            permissionId: data.permissionId,
            grantedBy: "system",
        };

        console.log("POST /api/user-permissions", request);

        // TODO: Replace with RTK Query mutation.
        // Add the server response to the list after API success.

        setOpenModal(false);
    };

    const handleRevokePermission = (assignment: IUserPermission) => {
        const confirmed = window.confirm(`Revoke ${permissionNames[assignment.permissionId] ?? "this permission"} from ${userNames[assignment.userId] ?? "this user"}?`);

        if (!confirmed) return;

        console.log(`DELETE /api/user-permissions/${assignment.id}`);

        // TODO: Replace with RTK Query mutation.
        // Remove the assignment from the list after API success.
        setUserPermissions((current) => current.filter((item) => item.id !== assignment.id));
    };

    const columns: TableColumn<IUserPermission>[] = [
        {
            key: "userId",
            header: "User",
            className: "min-w-[220px]",
            render: (value, row) => (
                <div className="flex items-center gap-3">
                    <div className="bg-primary-50 text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
                        <Users className="size-5" />
                    </div>

                    <div className="min-w-0">
                        <p className="text-foreground truncate font-semibold">{userNames[String(value)] ?? "Unknown User"}</p>

                        <p className="text-muted truncate text-xs">ID: {row.userId}</p>
                    </div>
                </div>
            ),
        },
        {
            key: "permissionId",
            header: "Permission",
            className: "min-w-[200px]",
            render: (value) => (
                <div className="flex items-center gap-2">
                    <KeyRound className="text-primary size-4" />

                    <span className="text-foreground text-sm font-medium">{permissionNames[String(value)] ?? "Unknown Permission"}</span>
                </div>
            ),
        },
        {
            key: "grantedBy",
            header: "Granted By",
            render: (value) => <span className="text-foreground text-sm">{String(value || "—")}</span>,
        },
        {
            key: "grantedAt",
            header: "Granted At",
            render: (value) => <span className="text-muted text-sm">{value ? new Date(String(value)).toLocaleDateString() : "—"}</span>,
        },
    ];

    const uniqueUsers = new Set(userPermissions.map((item) => item.userId)).size;

    const uniquePermissions = new Set(userPermissions.map((item) => item.permissionId)).size;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-foreground text-2xl font-bold tracking-tight">User Permissions</h1>

                    <p className="text-muted mt-1 text-sm">Grant and revoke direct permissions for users.</p>
                </div>

                <Button type="submit" size="md" onClick={() => setOpenModal(true)}>
                    Grant Permission
                </Button>
            </div>

            {/* Summary */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="border-border bg-card rounded-xl border p-4">
                    <div className="flex items-center gap-3">
                        <div className="bg-primary-50 text-primary flex size-10 items-center justify-center rounded-lg">
                            <KeyRound className="size-5" />
                        </div>

                        <div>
                            <p className="text-muted text-sm">Total Grants</p>

                            <p className="text-foreground mt-1 text-2xl font-bold">{userPermissions.length}</p>
                        </div>
                    </div>
                </div>

                <div className="border-border bg-card rounded-xl border p-4">
                    <div className="flex items-center gap-3">
                        <div className="bg-success/10 text-success flex size-10 items-center justify-center rounded-lg">
                            <Users className="size-5" />
                        </div>

                        <div>
                            <p className="text-muted text-sm">Users with Permissions</p>

                            <p className="text-success mt-1 text-2xl font-bold">{uniqueUsers}</p>
                        </div>
                    </div>
                </div>

                <div className="border-border bg-card rounded-xl border p-4">
                    <div className="flex items-center gap-3">
                        <div className="bg-primary-50 text-primary flex size-10 items-center justify-center rounded-lg">
                            <ShieldCheck className="size-5" />
                        </div>

                        <div>
                            <p className="text-muted text-sm">Unique Permissions</p>

                            <p className="text-primary mt-1 text-2xl font-bold">{uniquePermissions}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Table */}
            <DataTable<IUserPermission>
                data={userPermissions}
                columns={columns}
                rowKey="id"
                emptyMessage="No user permissions found."
                pagination={pagination}
                actions={{
                    delete: handleRevokePermission,
                }}
            />

            {/* Grant Permission Modal */}
            <AddUserPermission open={openModal} onClose={() => setOpenModal(false)} onSubmit={handleGrantPermission} users={users} permissions={permissions} loading={loading} />
        </div>
    );
}
