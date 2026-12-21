"use client";

import { ShieldCheck, Users, UserCheck } from "lucide-react";

import { useState } from "react";

import { Button } from "@/components/common/buttons";
import { DataTable, TableColumn } from "@/components/common/tables";

// import AddUserRole from "./AddUserRole";

import type { IUserRole, IUserRoleForm } from "./user-role.types";
import AddUserRole from "./AddUserRole";
import { defaultPagination } from "../../configuration/year-setup/year-setup.constants";

const userRoles: IUserRole[] = [
    {
        id: "22334455-6677-8899-aabb-ccddeeff0011",
        userId: "user-001",
        roleId: "role-001",
        assignedAt: "2026-09-27T13:40:00Z",
    },
    {
        id: "user-role-002",
        userId: "user-002",
        roleId: "role-002",
        assignedAt: "2026-09-28T09:15:00Z",
    },
    {
        id: "user-role-003",
        userId: "user-003",
        roleId: "role-003",
        assignedAt: "2026-09-29T10:30:00Z",
    },
];

const userNames: Record<string, string> = {
    "user-001": "Rahim Ahmed",
    "user-002": "Karim Hasan",
    "user-003": "Nusrat Jahan",
};

const roleNames: Record<string, string> = {
    "role-001": "Teacher",
    "role-002": "Accountant",
    "role-003": "SystemAdmin",
};

export default function UserRolesPage() {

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
    const users = [
        { name: "Rahim Ahmed", id: "user-001" },
        { name: "Karim Hasan", id: "user-002" },
        { name: "Nusrat Jahan", id: "user-003" },
    ];

    const roles = [
        { name: "Teacher", id: "role-001" },
        { name: "Accountant", id: "role-002" },
        { name: "SystemAdmin", id: "role-003" },
    ];

    const handleAssignRole = (data: IUserRoleForm) => {
        console.log("Assign role request:", data);

        /*
         * POST /api/user-roles
         *
         * Request:
         * {
         *   userId: data.userId,
         *   roleId: data.roleId
         * }
         *
         * RTK Query mutation will be integrated here.
         */

        setOpenModal(false);
    };

    const [openModal, setOpenModal] = useState(false);

    const handleCreate = () => {
        setOpenModal(true);
    };

    const handleDelete = (assignment: IUserRole) => {
        console.log("Remove role from user:", assignment);

        /*
         * DELETE /api/user-roles/{id}
         *
         * RTK Query will be added here.
         */
    };

    const columns: TableColumn<IUserRole>[] = [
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
            key: "roleId",
            header: "Assigned Role",
            className: "min-w-[200px]",
            render: (value) => (
                <div className="flex items-center gap-2">
                    <ShieldCheck className="text-primary size-4" />

                    <span className="text-foreground text-sm font-medium">{roleNames[String(value)] ?? "Unknown Role"}</span>
                </div>
            ),
        },
        {
            key: "assignedAt",
            header: "Assigned At",
            render: (value) => <span className="text-muted text-sm">{value ? new Date(String(value)).toLocaleDateString() : "—"}</span>,
        },
    ];

    const uniqueUsers = new Set(userRoles.map((item) => item.userId)).size;

    return (
        <div className="space-y-6">
            {/* Header */}

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-foreground text-2xl font-bold tracking-tight">User Roles</h1>

                    <p className="text-muted mt-1 text-sm">Assign and manage roles for system users.</p>
                </div>

                <Button type="submit" size="md" onClick={handleCreate}>
                    Assign Role
                </Button>
            </div>

            {/* Summary */}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="border-border bg-card rounded-xl border p-4">
                    <div className="flex items-center gap-3">
                        <div className="bg-primary-50 text-primary flex size-10 items-center justify-center rounded-lg">
                            <ShieldCheck className="size-5" />
                        </div>

                        <div>
                            <p className="text-muted text-sm">Total Assignments</p>

                            <p className="text-foreground mt-1 text-2xl font-bold">{userRoles.length}</p>
                        </div>
                    </div>
                </div>

                <div className="border-border bg-card rounded-xl border p-4">
                    <div className="flex items-center gap-3">
                        <div className="bg-success/10 text-success flex size-10 items-center justify-center rounded-lg">
                            <Users className="size-5" />
                        </div>

                        <div>
                            <p className="text-muted text-sm">Users with Roles</p>

                            <p className="text-success mt-1 text-2xl font-bold">{uniqueUsers}</p>
                        </div>
                    </div>
                </div>

                <div className="border-border bg-card rounded-xl border p-4">
                    <div className="flex items-center gap-3">
                        <div className="bg-primary-50 text-primary flex size-10 items-center justify-center rounded-lg">
                            <UserCheck className="size-5" />
                        </div>

                        <div>
                            <p className="text-muted text-sm">Assigned Roles</p>

                            <p className="text-primary mt-1 text-2xl font-bold">{new Set(userRoles.map((item) => item.roleId)).size}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Table */}

            <DataTable<IUserRole>
                data={userRoles}
                columns={columns}
                rowKey="id"
                emptyMessage="No user role assignments found."
                pagination={pagination}
                actions={{
                    delete: handleDelete,
                }}
            />

            {/* Assign Role Modal */}

            <AddUserRole open={openModal} onClose={() => setOpenModal(false)} onSubmit={handleAssignRole} users={users} roles={roles} />
        </div>
    );
}
