
"use client";

import {
    Building2,
    Mail,
    ShieldCheck,
    UserPlus,
    Users,
    X,
} from "lucide-react";

import { useState } from "react";

import { Button } from "@/components/common/buttons";

import {
    DataTable,
    TableColumn,
} from "@/components/common/tables";

import { cn } from "@/lib/utils";

import AddUser from "./AddUser";

import type {
    IUser,
} from "./user.types";

const users: IUser[] = [
    {
        id: "9f8e7d6c-5b4a-4321-9b8a-0c1d2e3f4a5b",
        tenantId:
            "e7a1f3c2-4d5b-4f2a-9c6d-1a2b3c4d5e6f",
        username: "jdoe",
        email: "jdoe@acme.edu",
        firstName: "John",
        lastName: "Doe",
        isActive: true,
        roles: [
            {
                id: "f1e2d3c4-b5a6-47f8-9a0b-1c2d3e4f5a6b",
                name: "Admin",
            },
        ],
        createdAt: "2026-09-27T12:40:00Z",
    },
    {
        id: "a1b2c3d4-e5f6-4789-8a0b-1c2d3e4f5a6b",
        tenantId:
            "b2c3d4e5-6f78-4a9b-8c7d-0e1f2a3b4c5d",
        username: "jsmith",
        email: "jsmith@contoso.edu",
        firstName: "Jane",
        lastName: "Smith",
        isActive: true,
        roles: [
            {
                id: "f1e2d3c4-b5a6-47f8-9a0b-1c2d3e4f5a6b",
                name: "Teacher",
            },
        ],
        createdAt: "2026-08-15T10:20:00Z",
    },
    {
        id: "c1d2e3f4-a5b6-4789-0c1d-2e3f4a5b6c7d",
        tenantId:
            "b2c3d4e5-6f78-4a9b-8c7d-0e1f2a3b4c5d",
        username: "admin",
        email: "admin@contoso.edu",
        firstName: "System",
        lastName: "Administrator",
        isActive: false,
        roles: [
            {
                id: "f1e2d3c4-b5a6-47f8-9a0b-1c2d3e4f5a6b",
                name: "Admin",
            },
        ],
        createdAt: "2026-07-20T08:30:00Z",
    },
];

export default function UsersPage() {
    const [openModal, setOpenModal] =
        useState(false);

    const [selectedUser, setSelectedUser] =
        useState<IUser | null>(null);

    const [viewOpen, setViewOpen] =
        useState(false);

    const handleCreate = () => {
        setSelectedUser(null);
        setOpenModal(true);
    };

    const handleEdit = (user: IUser) => {
        setSelectedUser(user);
        setOpenModal(true);
    };

    const handleView = (user: IUser) => {
        setSelectedUser(user);
        setViewOpen(true);
    };

    const handleDelete = (user: IUser) => {
        console.log("Delete user:", user);

        /*
         * DELETE /api/users/{id}
         *
         * RTK Query will be added here.
         */
    };

    const columns: TableColumn<IUser>[] = [
        {
            key: "firstName",
            header: "User",
            className: "min-w-[240px]",
            render: (value, row) => (
                <div className="flex items-center gap-3">
                    <div
                        className="
                            flex size-10 shrink-0
                            items-center justify-center
                            rounded-xl
                            bg-primary-50
                            text-primary
                        "
                    >
                        <UserPlus className="size-5" />
                    </div>

                    <div className="min-w-0">
                        <p
                            className="
                                truncate
                                font-semibold
                                text-foreground
                            "
                        >
                            {row.firstName}{" "}
                            {row.lastName}
                        </p>

                        <p
                            className="
                                truncate
                                text-xs
                                text-muted
                            "
                        >
                            @{row.username}
                        </p>
                    </div>
                </div>
            ),
        },

        {
            key: "email",
            header: "Email",
            className: "min-w-[220px]",
            render: (value) => (
                <div className="flex items-center gap-2">
                    <Mail className="size-4 text-muted" />

                    <span className="text-sm text-foreground">
                        {String(value)}
                    </span>
                </div>
            ),
        },

        {
            key: "tenantId",
            header: "Tenant",
            className: "min-w-[220px]",
            render: (value) => (
                <div className="flex items-center gap-2">
                    <Building2 className="size-4 text-muted" />

                    <span
                        className="
                            max-w-[180px]
                            truncate
                            text-sm
                            text-foreground
                        "
                        title={String(value)}
                    >
                        {String(value)}
                    </span>
                </div>
            ),
        },

        {
            key: "roles",
            header: "Role",
            className: "min-w-[130px]",
            render: (value) => {
                const roles =
                    (value as IUser["roles"]) ?? [];

                if (!roles.length) {
                    return (
                        <span className="text-sm text-muted">
                            No Role
                        </span>
                    );
                }

                return (
                    <div className="flex flex-wrap gap-1.5">
                        {roles.map((role) => (
                            <span
                                key={role.id}
                                className="
                                    inline-flex
                                    items-center
                                    gap-1.5
                                    rounded-full
                                    bg-primary/10
                                    px-2.5
                                    py-1
                                    text-xs
                                    font-medium
                                    text-primary
                                "
                            >
                                <ShieldCheck className="size-3.5" />

                                {role.name}
                            </span>
                        ))}
                    </div>
                );
            },
        },

        {
            key: "isActive",
            header: "Status",
            render: (value) => {
                const active = Boolean(value);

                return (
                    <span
                        className={cn(
                            "inline-flex items-center gap-1.5",
                            "rounded-full px-2.5 py-1",
                            "text-xs font-medium",
                            active
                                ? [
                                    "bg-success/10",
                                    "text-success",
                                ]
                                : [
                                    "bg-danger/10",
                                    "text-danger",
                                ],
                        )}
                    >
                        <span
                            className={cn(
                                "size-1.5 rounded-full",
                                active
                                    ? "bg-success"
                                    : "bg-danger",
                            )}
                        />

                        {active
                            ? "Active"
                            : "Inactive"}
                    </span>
                );
            },
        },

        {
            key: "createdAt",
            header: "Created",
            render: (value) => (
                <span className="text-sm text-muted">
                    {value
                        ? new Date(
                            String(value),
                        ).toLocaleDateString()
                        : "-"}
                </span>
            ),
        },
    ];

    const activeUsers =
        users.filter(
            (user) => user.isActive,
        ).length;

    const adminUsers =
        users.filter((user) =>
            user.roles?.some(
                (role) =>
                    role.name.toLowerCase() ===
                    "admin",
            ),
        ).length;

    return (
        <div className="space-y-6">
            {/* Header */}

            <div
                className="
                    flex flex-col
                    gap-4
                    sm:flex-row
                    sm:items-center
                    sm:justify-between
                "
            >
                <div>
                    <h1
                        className="
                            text-2xl
                            font-bold
                            tracking-tight
                            text-foreground
                        "
                    >
                        Users
                    </h1>

                    <p className="mt-1 text-sm text-muted">
                        Manage system users and their access.
                    </p>
                </div>

                <Button
                    type="submit"
                    size="md"
                    onClick={handleCreate}
                >
                    Add User
                </Button>
            </div>

            {/* Summary */}

            <div
                className="
                    grid
                    grid-cols-1
                    gap-4
                    sm:grid-cols-3
                "
            >
                {/* Total */}

                <div
                    className="
                        rounded-xl
                        border border-border
                        bg-card
                        p-4
                    "
                >
                    <div className="flex items-center gap-3">
                        <div
                            className="
                                flex size-10
                                items-center justify-center
                                rounded-lg
                                bg-primary-50
                                text-primary
                            "
                        >
                            <Users className="size-5" />
                        </div>

                        <div>
                            <p className="text-sm text-muted">
                                Total Users
                            </p>

                            <p
                                className="
                                    mt-1
                                    text-2xl
                                    font-bold
                                    text-foreground
                                "
                            >
                                {users.length}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Active */}

                <div
                    className="
                        rounded-xl
                        border border-border
                        bg-card
                        p-4
                    "
                >
                    <div className="flex items-center gap-3">
                        <div
                            className="
                                flex size-10
                                items-center justify-center
                                rounded-lg
                                bg-success/10
                                text-success
                            "
                        >
                            <UserPlus className="size-5" />
                        </div>

                        <div>
                            <p className="text-sm text-muted">
                                Active Users
                            </p>

                            <p
                                className="
                                    mt-1
                                    text-2xl
                                    font-bold
                                    text-success
                                "
                            >
                                {activeUsers}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Admin */}

                <div
                    className="
                        rounded-xl
                        border border-border
                        bg-card
                        p-4
                    "
                >
                    <div className="flex items-center gap-3">
                        <div
                            className="
                                flex size-10
                                items-center justify-center
                                rounded-lg
                                bg-primary-50
                                text-primary
                            "
                        >
                            <ShieldCheck className="size-5" />
                        </div>

                        <div>
                            <p className="text-sm text-muted">
                                Admin Users
                            </p>

                            <p
                                className="
                                    mt-1
                                    text-2xl
                                    font-bold
                                    text-primary
                                "
                            >
                                {adminUsers}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Table */}

            <DataTable<IUser>
                data={users}
                columns={columns}
                rowKey="id"
                emptyMessage="No users found."
                pagination={{
                    mode: "client",
                    pageSize: 10,
                }}
                actions={{
                    view: handleView,
                    edit: handleEdit,
                    delete: handleDelete,
                }}
            />

            {/* Create / Edit Modal */}

            <AddUser
                open={openModal}
                onClose={() => {
                    setOpenModal(false);
                    setSelectedUser(null);
                }}
                user={
                    selectedUser
                        ? {
                            tenantId:
                                selectedUser.tenantId,
                            username:
                                selectedUser.username,
                            email:
                                selectedUser.email,
                            firstName:
                                selectedUser.firstName,
                            lastName:
                                selectedUser.lastName,
                            isActive:
                                selectedUser.isActive,
                        }
                        : null
                }
            />

            {/* View Modal */}

            {viewOpen && selectedUser && (
                <div
                    className="
                        fixed inset-0 z-[100]
                        flex items-center justify-center
                        bg-foreground/40
                        p-4
                        backdrop-blur-sm
                    "
                    onMouseDown={() =>
                        setViewOpen(false)
                    }
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        className="
                            w-full
                            max-w-lg
                            overflow-hidden
                            rounded-2xl
                            border border-border
                            bg-card
                            shadow-2xl
                        "
                        onMouseDown={(event) =>
                            event.stopPropagation()
                        }
                    >
                        <div
                            className="
                                flex items-center
                                justify-between
                                border-b border-border
                                px-5 py-4
                            "
                        >
                            <div>
                                <h2
                                    className="
                                        text-lg
                                        font-bold
                                        text-foreground
                                    "
                                >
                                    User Details
                                </h2>

                                <p className="text-sm text-muted">
                                    View user information.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() =>
                                    setViewOpen(false)
                                }
                                className="
                                    inline-flex size-9
                                    cursor-pointer
                                    items-center justify-center
                                    rounded-lg
                                    text-muted
                                    hover:bg-muted-background
                                    hover:text-foreground
                                "
                            >
                                <X className="size-5" />
                            </button>
                        </div>

                        <div className="space-y-4 p-5">
                            <div>
                                <p className="text-xs text-muted">
                                    Name
                                </p>

                                <p className="mt-1 font-medium text-foreground">
                                    {selectedUser.firstName}{" "}
                                    {selectedUser.lastName}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-muted">
                                    Username
                                </p>

                                <p className="mt-1 font-medium text-foreground">
                                    @{selectedUser.username}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-muted">
                                    Email
                                </p>

                                <p className="mt-1 font-medium text-foreground">
                                    {selectedUser.email}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-muted">
                                    Tenant ID
                                </p>

                                <p className="mt-1 break-all text-sm text-foreground">
                                    {selectedUser.tenantId}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-muted">
                                    Roles
                                </p>

                                <div className="mt-2 flex flex-wrap gap-2">
                                    {selectedUser.roles?.length ? (
                                        selectedUser.roles.map(
                                            (role) => (
                                                <span
                                                    key={role.id}
                                                    className="
                                                        rounded-full
                                                        bg-primary/10
                                                        px-3 py-1
                                                        text-xs
                                                        font-medium
                                                        text-primary
                                                    "
                                                >
                                                    {role.name}
                                                </span>
                                            ),
                                        )
                                    ) : (
                                        <span className="text-sm text-muted">
                                            No Role
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div>
                                <p className="text-xs text-muted">
                                    Status
                                </p>

                                <p
                                    className={cn(
                                        "mt-1 text-sm font-medium",
                                        selectedUser.isActive
                                            ? "text-success"
                                            : "text-danger",
                                    )}
                                >
                                    {selectedUser.isActive
                                        ? "Active"
                                        : "Inactive"}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
