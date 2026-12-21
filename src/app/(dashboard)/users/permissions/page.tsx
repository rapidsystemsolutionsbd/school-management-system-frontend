"use client";

import { ShieldCheck, KeyRound, FileKey } from "lucide-react";

import { useState } from "react";

import { Button } from "@/components/common/buttons";
import { DataTable, TableColumn } from "@/components/common/tables";

// import AddPermission from "./AddPermission";

import type { IPermission, IPermissionForm } from "./permission.types";
import AddPermission from "./AddPermission";
import { defaultPagination } from "../../configuration/year-setup/year-setup.constants";

const permissions: IPermission[] = [
    {
        id: "c1d2e3f4-5a6b-47c8-9d0e-1f2a3b4c5d6e",
        name: "Courses.Create",
        description: "Permission to create courses",
        createdAt: "2026-09-27T12:55:00Z",
    },
    {
        id: "d4c3b2a1-0f9e-48b7-8a6c-5e4d3c2b1a0f",
        name: "Courses.View",
        description: "Permission to view courses",
        createdAt: "2026-09-27T13:00:00Z",
    },
    {
        id: "permission-003",
        name: "Courses.Update",
        description: "Permission to update courses",
        createdAt: "2026-09-27T13:05:00Z",
    },
    {
        id: "permission-004",
        name: "Courses.Delete",
        description: "Permission to delete courses",
        createdAt: "2026-09-27T13:10:00Z",
    },
    {
        id: "permission-005",
        name: "Students.Create",
        description: "Permission to create students",
        createdAt: "2026-09-28T09:15:00Z",
    },
    {
        id: "permission-006",
        name: "Students.View",
        description: "Permission to view students",
        createdAt: "2026-09-28T09:20:00Z",
    },
    {
        id: "permission-007",
        name: "Students.Update",
        description: "Permission to update student information",
        createdAt: "2026-09-28T09:25:00Z",
    },
    {
        id: "permission-008",
        name: "Students.Delete",
        description: "Permission to delete students",
        createdAt: "2026-09-28T09:30:00Z",
    },
];

export default function PermissionsPage() {
    const [openModal, setOpenModal] = useState(false);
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

    const [selectedPermission, setSelectedPermission] = useState<IPermission | null>(null);

    const handleCreate = () => {
        setSelectedPermission(null);
        setOpenModal(true);
    };

    const handleEdit = (permission: IPermission) => {
        setSelectedPermission(permission);
        setOpenModal(true);
    };

    const handleView = (permission: IPermission) => {
        console.log("View permission:", permission);
    };

    const handleDelete = (permission: IPermission) => {
        console.log("Delete permission:", permission);

        /*
         * DELETE /api/permissions/{id}
         *
         * RTK Query will be added here.
         */
    };

    const columns: TableColumn<IPermission>[] = [
        {
            key: "name",
            header: "Permission",
            className: "min-w-[240px]",
            render: (value, row) => (
                <div className="flex items-center gap-3">
                    <div className="bg-primary-50 text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
                        <KeyRound className="size-5" />
                    </div>

                    <div className="min-w-0">
                        <p className="text-foreground truncate font-semibold">{String(value)}</p>

                        <p className="text-muted truncate text-xs">ID: {row.id}</p>
                    </div>
                </div>
            ),
        },

        {
            key: "description",
            header: "Description",
            className: "min-w-[320px]",
            render: (value) => <span className="text-foreground text-sm">{String(value) || "—"}</span>,
        },

        {
            key: "createdAt",
            header: "Created",
            render: (value) => <span className="text-muted text-sm">{value ? new Date(String(value)).toLocaleDateString() : "—"}</span>,
        },
    ];

    return (
        <div className="space-y-6">
            {/* Header */}

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-foreground text-2xl font-bold tracking-tight">Permissions</h1>

                    <p className="text-muted mt-1 text-sm">Manage system permissions and access controls.</p>
                </div>

                <Button type="submit" size="md" onClick={handleCreate}>
                    Add Permission
                </Button>
            </div>

            {/* Summary */}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {/* Total Permissions */}

                <div className="border-border bg-card rounded-xl border p-4">
                    <div className="flex items-center gap-3">
                        <div className="bg-primary-50 text-primary flex size-10 items-center justify-center rounded-lg">
                            <KeyRound className="size-5" />
                        </div>

                        <div>
                            <p className="text-muted text-sm">Total Permissions</p>

                            <p className="text-foreground mt-1 text-2xl font-bold">{permissions.length}</p>
                        </div>
                    </div>
                </div>

                {/* Course Permissions */}

                <div className="border-border bg-card rounded-xl border p-4">
                    <div className="flex items-center gap-3">
                        <div className="bg-success/10 text-success flex size-10 items-center justify-center rounded-lg">
                            <ShieldCheck className="size-5" />
                        </div>

                        <div>
                            <p className="text-muted text-sm">Course Permissions</p>

                            <p className="text-success mt-1 text-2xl font-bold">{permissions.filter((permission) => permission.name.startsWith("Courses.")).length}</p>
                        </div>
                    </div>
                </div>

                {/* Student Permissions */}

                <div className="border-border bg-card rounded-xl border p-4">
                    <div className="flex items-center gap-3">
                        <div className="bg-primary-50 text-primary flex size-10 items-center justify-center rounded-lg">
                            <FileKey className="size-5" />
                        </div>

                        <div>
                            <p className="text-muted text-sm">Student Permissions</p>

                            <p className="text-primary mt-1 text-2xl font-bold">{permissions.filter((permission) => permission.name.startsWith("Students.")).length}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Table */}

            <DataTable<IPermission>
                data={permissions}
                columns={columns}
                rowKey="id"
                emptyMessage="No permissions found."
                pagination={pagination}
                actions={{
                    view: handleView,
                    edit: handleEdit,
                    delete: handleDelete,
                }}
            />

            {/* Create / Edit Modal */}

            <AddPermission
                open={openModal}
                onClose={() => {
                    setOpenModal(false);
                    setSelectedPermission(null);
                }}
                permission={
                    selectedPermission
                        ? {
                            name: selectedPermission.name,
                            description: selectedPermission.description,
                        }
                        : null
                }
            />
        </div>
    );
}
