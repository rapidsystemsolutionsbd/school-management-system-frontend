
"use client";

import { useState } from "react";
import { Building2, Globe, Users } from "lucide-react";
import { toast } from "react-toastify";

import { Button } from "@/components/common/buttons";
import {
    DataTable,
    type TableColumn,
} from "@/components/common/tables";

import { getApiErrorMessage } from "@/lib/ApiErrorHandle";

import {
    useCreateTenantMutation,
    useGetAllTenantsQuery,
} from "@/lib/api/tenantApi";

import AddTenant from "./AddTenant";

import type { ITenant, ITenantForm } from "./tenant.types";
import { defaultPagination } from "../configuration/year-setup/year-setup.constants";

export default function TenantsPage() {
    const {
        data: tenantsData,
        isLoading,
        isError,
    } = useGetAllTenantsQuery();

    const [page, setPage] = useState(defaultPagination.page);
    const [pageSize, setPageSize] = useState(defaultPagination.pageSize);

    const { data: tenantData } = useGetAllTenantsQuery({
        page,
        pageSize,
    });

    const pagination = {
        ...(tenantData?.pagination || defaultPagination),
        page,
        pageSize,
        onPageChange: setPage,
        onPageSizeChange: (size: number) => {
            setPageSize(size);
            setPage(1);
        },
    };

    console.log({ tenantsData })
    const [createTenant, { isLoading: isCreating }] =
        useCreateTenantMutation();

    const [openModal, setOpenModal] = useState(false);

    const [selectedTenant, setSelectedTenant] =
        useState<ITenant | null>(null);


    const handleCreate = () => {
        setSelectedTenant(null);
        setOpenModal(true);
    };

    const handleEdit = (tenant: ITenant) => {
        setSelectedTenant(tenant);
        setOpenModal(true);
    };

    const handleView = (tenant: ITenant) => {
        console.log("View tenant:", tenant);
    };

    const handleSaveTenant = async (values: ITenantForm) => {
        const payload: ITenantForm = {
            name: values.name.trim(),
            subdomain: values.subdomain.trim().toLowerCase(),
            adminEmail: values.adminEmail.trim(),
            adminPassword: values.adminPassword,
            adminName: values.adminName.trim(),
        };

        try {
            await createTenant(payload).unwrap();

            toast.success("Tenant created successfully.");

            setOpenModal(false);
            setSelectedTenant(null);
        } catch (error) {
            getApiErrorMessage(error);
        }
    };

    const columns: TableColumn<ITenant>[] = [
        {
            key: "name",
            header: "Tenant",
            className: "min-w-[220px]",
            render: (value, row) => (
                <div className="flex items-center gap-3">
                    <div className="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
                        <Building2 className="size-5" />
                    </div>

                    <div className="min-w-0">
                        <p className="text-foreground truncate font-semibold">
                            {String(value)}
                        </p>

                        <p className="text-muted truncate text-xs">
                            ID: {row.id}
                        </p>
                    </div>
                </div>
            ),
        },
        {
            key: "subdomain",
            header: "Subdomain",
            className: "min-w-[160px]",
            render: (value) => (
                <div className="flex items-center gap-2">
                    <Globe className="text-muted size-4" />
                    <span className="text-foreground text-sm">
                        {String(value)}
                    </span>
                </div>
            ),
        },
        {
            key: "adminName",
            header: "Administrator",
            className: "min-w-[160px]",
            render: (value) => (
                <div className="flex items-center gap-2">
                    <Users className="text-muted size-4" />
                    <span className="text-foreground text-sm">
                        {String(value)}
                    </span>
                </div>
            ),
        },

        {
            key: "createdAt",
            header: "Created",
            render: (value) => (
                <span className="text-muted text-sm">
                    {value
                        ? new Date(String(value)).toLocaleDateString()
                        : "—"}
                </span>
            ),
        },
    ];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-foreground text-2xl font-bold tracking-tight">
                        Tenants
                    </h1>

                    <p className="text-muted mt-1 text-sm">
                        Manage organizations and their administrators.
                    </p>
                </div>

                <Button type="submit" onClick={handleCreate}>
                    Add Tenant
                </Button>
            </div>

            {/* Summary */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="border-border bg-card rounded-xl border p-4">
                    <div className="flex items-center gap-3">
                        <div className="bg-primary/10 text-primary flex size-10 items-center justify-center rounded-lg">
                            <Building2 className="size-5" />
                        </div>

                        <div>
                            <p className="text-muted text-sm">Total Tenants</p>
                            <p className="text-foreground mt-1 text-2xl font-bold">
                                {tenantData?.items.length}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="border-border bg-card rounded-xl border p-4">
                    <div className="flex items-center gap-3">
                        <div className="bg-success/10 text-success flex size-10 items-center justify-center rounded-lg">
                            <Users className="size-5" />
                        </div>

                        <div>
                            <p className="text-muted text-sm">
                                Administrators
                            </p>
                            <p className="text-foreground mt-1 text-2xl font-bold">
                                {tenantsData?.items.length}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="border-border bg-card rounded-xl border p-4">
                    <div className="flex items-center gap-3">
                        <div className="bg-primary/10 text-primary flex size-10 items-center justify-center rounded-lg">
                            <Globe className="size-5" />
                        </div>

                        <div>
                            <p className="text-muted text-sm">Subdomains</p>
                            <p className="text-foreground mt-1 text-2xl font-bold">
                                {tenantsData?.items.length}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Table */}
            {isError ? (
                <div className="border-border bg-card rounded-xl border p-8 text-center">
                    <p className="text-danger font-medium">
                        Failed to load tenants.
                    </p>

                    <p className="text-muted mt-1 text-sm">
                        Please try again later.
                    </p>
                </div>
            ) : (
                <DataTable<ITenant>
                    data={tenantData?.items || []}
                    columns={columns}
                    rowKey="id"
                    emptyMessage={
                        isLoading
                            ? "Loading tenants..."
                            : "No tenants found."
                    }
                    pagination={pagination}
                    actions={{
                        view: handleView,
                        edit: handleEdit,
                    }}
                />
            )}

            {/* Tenant Modal */}
            <AddTenant
                open={openModal}
                onClose={() => {
                    setOpenModal(false);
                    setSelectedTenant(null);
                }}
                onSubmit={handleSaveTenant}
                tenant={selectedTenant}
                isLoading={isCreating}
            />
        </div>
    );
}
