"use client";

import { useMemo, useState } from "react";
import { ShieldCheck, KeyRound, Network } from "lucide-react";

import { Button } from "@/components/common/buttons";
import { DataTable, type TableColumn } from "@/components/common/tables";

import AddEndpointPermission from "./AddEndpointPermission";

import type { IEndpointPermission, IEndpointPermissionForm } from "./endpoint-permission.types";
import { defaultPagination } from "../../configuration/year-setup/year-setup.constants";

const initialData: IEndpointPermission[] = [
    {
        id: "endpoint-permission-001",
        endpoint: "/api/courses",
        httpMethod: "POST",
        permissionId: "permission-001",
        description: "Requires Courses.Create",
        createdAt: "2026-09-27T13:50:00Z",
    },
    {
        id: "endpoint-permission-002",
        endpoint: "/api/courses",
        httpMethod: "GET",
        permissionId: "permission-002",
        description: "Requires Courses.View",
        createdAt: "2026-09-27T14:00:00Z",
    },
    {
        id: "endpoint-permission-003",
        endpoint: "/api/students",
        httpMethod: "POST",
        permissionId: "permission-003",
        description: "Requires Students.Create",
        createdAt: "2026-09-28T09:15:00Z",
    },
];

const permissions = [
    { name: "Courses.Create", id: "permission-001" },
    { name: "Courses.View", id: "permission-002" },
    { name: "Students.Create", id: "permission-003" },
    { name: "Students.View", id: "permission-004" },
    { name: "Students.Update", id: "permission-005" },
    { name: "Students.Delete", id: "permission-006" },
];

const permissionNames = Object.fromEntries(permissions.map((permission) => [permission.id, permission.name]));

export default function EndpointPermissionPage() {
    const [items, setItems] = useState<IEndpointPermission[]>(initialData);

    const [openModal, setOpenModal] = useState(false);
    const [selectedItem, setSelectedItem] = useState<IEndpointPermission | null>(null);
    const [loading, setLoading] = useState(false);

    const uniqueEndpoints = useMemo(() => new Set(items.map((item) => item.endpoint)).size, [items]);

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

    const handleCreate = () => {
        setSelectedItem(null);
        setOpenModal(true);
    };

    const handleEdit = (item: IEndpointPermission) => {
        setSelectedItem(item);
        setOpenModal(true);
    };

    const handleSubmit = (data: IEndpointPermissionForm, id?: string) => {
        if (id) {
            const request = {
                description: data.description,
            };

            console.log(`PUT /api/endpoint-permissions/${id}`, request);

            // TODO: Replace with RTK Query update mutation.
            setItems((current) => current.map((item) => (item.id === id ? { ...item, description: data.description } : item)));
        } else {
            const request = {
                endpoint: data.endpoint,
                httpMethod: data.httpMethod,
                permissionId: data.permissionId,
                description: data.description,
            };

            console.log("POST /api/endpoint-permissions", request);

            // TODO: Replace with RTK Query create mutation.
            // Use the server response to add the created record.
            setItems((current) => [
                {
                    ...data,
                    id: `temporary-${Date.now()}`,
                    createdAt: new Date().toISOString(),
                },
                ...current,
            ]);
        }

        setOpenModal(false);
        setSelectedItem(null);
    };

    const handleDelete = (item: IEndpointPermission) => {
        const confirmed = window.confirm(`Delete the mapping for ${item.httpMethod} ${item.endpoint}?`);

        if (!confirmed) return;

        console.log(`DELETE /api/endpoint-permissions/${item.id}`);

        // TODO: Replace with RTK Query delete mutation.
        setItems((current) => current.filter((record) => record.id !== item.id));
    };

    const columns: TableColumn<IEndpointPermission>[] = [
        {
            key: "endpoint",
            header: "Endpoint",
            className: "min-w-[220px]",
            render: (value, row) => (
                <div className="flex items-start gap-3">
                    <div className="bg-primary-50 text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
                        <Network className="size-5" />
                    </div>

                    <div className="min-w-0">
                        <p className="text-foreground font-semibold">{String(value)}</p>

                        <p className="text-muted mt-1 text-xs">{row.httpMethod} request</p>
                    </div>
                </div>
            ),
        },
        {
            key: "httpMethod",
            header: "Method",
            render: (value) => {
                const method = String(value);

                const methodStyles: Record<string, string> = {
                    GET: "bg-info/10 text-info",
                    POST: "bg-success/10 text-success",
                    PUT: "bg-primary/10 text-primary",
                    PATCH: "bg-primary/10 text-primary",
                    DELETE: "bg-danger/10 text-danger",
                };

                return <span className={`inline-flex rounded-md px-2.5 py-1 text-xs font-semibold ${methodStyles[method] ?? "bg-muted-background text-muted"}`}>{method}</span>;
            },
        },
        {
            key: "permissionId",
            header: "Required Permission",
            className: "min-w-[190px]",
            render: (value) => (
                <div className="flex items-center gap-2">
                    <KeyRound className="text-primary size-4" />

                    <span className="text-foreground text-sm font-medium">{permissionNames[String(value)] ?? "Unknown Permission"}</span>
                </div>
            ),
        },
        {
            key: "description",
            header: "Description",
            className: "min-w-[240px]",
            render: (value) => <span className="text-muted text-sm">{String(value || "—")}</span>,
        },
        {
            key: "createdAt",
            header: "Created At",
            render: (value) => <span className="text-muted text-sm">{value ? new Date(String(value)).toLocaleDateString() : "—"}</span>,
        },
    ];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-foreground text-2xl font-bold tracking-tight">Endpoint Permissions</h1>

                    <p className="text-muted mt-1 text-sm">Map API endpoints to their required permissions.</p>
                </div>

                <Button type="submit" size="md" onClick={handleCreate}>
                    Create Mapping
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
                            <p className="text-muted text-sm">Total Mappings</p>
                            <p className="text-foreground mt-1 text-2xl font-bold">{items.length}</p>
                        </div>
                    </div>
                </div>

                <div className="border-border bg-card rounded-xl border p-4">
                    <div className="flex items-center gap-3">
                        <div className="bg-success/10 text-success flex size-10 items-center justify-center rounded-lg">
                            <Network className="size-5" />
                        </div>

                        <div>
                            <p className="text-muted text-sm">Unique Endpoints</p>
                            <p className="text-success mt-1 text-2xl font-bold">{uniqueEndpoints}</p>
                        </div>
                    </div>
                </div>

                <div className="border-border bg-card rounded-xl border p-4">
                    <div className="flex items-center gap-3">
                        <div className="bg-primary-50 text-primary flex size-10 items-center justify-center rounded-lg">
                            <KeyRound className="size-5" />
                        </div>

                        <div>
                            <p className="text-muted text-sm">Permissions Used</p>
                            <p className="text-primary mt-1 text-2xl font-bold">{new Set(items.map((item) => item.permissionId)).size}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Table */}
            <DataTable<IEndpointPermission>
                data={items}
                columns={columns}
                rowKey="id"
                emptyMessage="No endpoint permission mappings found."
                pagination={pagination}
                actions={{
                    edit: handleEdit,
                    delete: handleDelete,
                }}
            />

            {/* Modal */}
            <AddEndpointPermission
                open={openModal}
                onClose={() => {
                    setOpenModal(false);
                    setSelectedItem(null);
                }}
                onSubmit={handleSubmit}
                permissions={permissions}
                endpointPermission={selectedItem}
                loading={loading}
            />
        </div>
    );
}
