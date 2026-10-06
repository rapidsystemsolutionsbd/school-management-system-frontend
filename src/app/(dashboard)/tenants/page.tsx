"use client";

import {
    Building2,
    Globe,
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

import AddTenant from "./AddTenant";

import type {
    ITenant,
} from "./tenant.types";

const tenants: ITenant[] = [
    {
        id: "e7a1f3c2-4d5b-4f2a-9c6d-1a2b3c4d5e6f",
        name: "Acme Education",
        domain: "acme.edu",
        isActive: true,
        createdAt: "2026-09-27T12:34:56Z",
    },
    {
        id: "b2c3d4e5-6f78-4a9b-8c7d-0e1f2a3b4c5d",
        name: "Contoso Schools",
        domain: "contoso.edu",
        isActive: false,
        createdAt: "2025-05-10T09:15:00Z",
    },
];

export default function TenantsPage() {
    const [openModal, setOpenModal] =
        useState(false);

    const [selectedTenant, setSelectedTenant] =
        useState<ITenant | null>(null);

    const [viewOpen, setViewOpen] =
        useState(false);

    const handleCreate = () => {
        setSelectedTenant(null);
        setOpenModal(true);
    };

    const handleEdit = (tenant: ITenant) => {
        setSelectedTenant(tenant);
        setOpenModal(true);
    };

    const handleView = (tenant: ITenant) => {
        setSelectedTenant(tenant);
        setViewOpen(true);
    };

    const handleDelete = (tenant: ITenant) => {
        console.log("Delete tenant:", tenant);

        /*
         * DELETE /api/tenants/{id}
         *
         * RTK Query will be added here.
         */
    };

    const columns: TableColumn<ITenant>[] = [
        {
            key: "name",
            header: "Tenant",
            className: "min-w-[220px]",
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
                        <Building2 className="size-5" />
                    </div>

                    <div className="min-w-0">
                        <p
                            className="
                                truncate
                                font-semibold
                                text-foreground
                            "
                        >
                            {String(value)}
                        </p>

                        <p
                            className="
                                truncate
                                text-xs
                                text-muted
                            "
                        >
                            ID: {row.id}
                        </p>
                    </div>
                </div>
            ),
        },

        {
            key: "domain",
            header: "Domain",
            className: "min-w-[180px]",
            render: (value) => (
                <div className="flex items-center gap-2">
                    <Globe className="size-4 text-muted" />

                    <span className="text-sm text-foreground">
                        {String(value)}
                    </span>
                </div>
            ),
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
                    {new Date(
                        String(value),
                    ).toLocaleDateString()}
                </span>
            ),
        },
    ];

    const activeTenants =
        tenants.filter(
            (tenant) => tenant.isActive,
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
                        Tenants
                    </h1>

                    <p className="mt-1 text-sm text-muted">
                        Manage organizations and tenant
                        configurations.
                    </p>
                </div>

                <Button
                    type="submit"
                    size="md"
                    onClick={handleCreate}
                >
                    Add Tenant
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
                            <Building2 className="size-5" />
                        </div>

                        <div>
                            <p className="text-sm text-muted">
                                Total Tenants
                            </p>

                            <p className="mt-1 text-2xl font-bold text-foreground">
                                {tenants.length}
                            </p>
                        </div>
                    </div>
                </div>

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
                            <Users className="size-5" />
                        </div>

                        <div>
                            <p className="text-sm text-muted">
                                Active Tenants
                            </p>

                            <p className="mt-1 text-2xl font-bold text-success">
                                {activeTenants}
                            </p>
                        </div>
                    </div>
                </div>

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
                            <Globe className="size-5" />
                        </div>

                        <div>
                            <p className="text-sm text-muted">
                                Domains
                            </p>

                            <p className="mt-1 text-2xl font-bold text-primary">
                                {tenants.length}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Table */}

            <DataTable<ITenant>
                data={tenants}
                columns={columns}
                rowKey="id"
                emptyMessage="No tenants found."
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

            <AddTenant
                open={openModal}
                onClose={() => {
                    setOpenModal(false);
                    setSelectedTenant(null);
                }}
                tenant={
                    selectedTenant
                        ? {
                            name:
                                selectedTenant.name,
                            domain:
                                selectedTenant.domain,
                            isActive:
                                selectedTenant.isActive,
                        }
                        : null
                }
            />
        </div>
    );
}


