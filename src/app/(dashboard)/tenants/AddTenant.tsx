"use client";

import * as React from "react";

import { Building2, X } from "lucide-react";

import { FormProvider, useForm } from "react-hook-form";

import { Button } from "@/components/common/buttons";

import { FormCheckbox, FormField } from "@/components/form";
import { ITenantForm } from "./tenant.types";
import { zodResolver } from "@hookform/resolvers/zod";
import { tenantSchema } from "./tenant.schema";

interface AddTenantProps {
    open: boolean;
    onClose: () => void;
    tenant?: ITenantForm | null;
}

export default function AddTenant({ open, onClose, tenant = null }: AddTenantProps) {
    const form = useForm<ITenantForm>({
        resolver: zodResolver(tenantSchema),
        mode: "onBlur",
        defaultValues: {
            name: tenant?.name ?? "",
            domain: tenant?.domain ?? "",
            isActive: tenant?.isActive ?? true,
        },
    });

    const {
        handleSubmit,
        reset,
        formState: {},
    } = form;

    React.useEffect(() => {
        if (!open) {
            return;
        }

        reset({
            name: tenant?.name ?? "",
            domain: tenant?.domain ?? "",
            isActive: tenant?.isActive ?? true,
        });
    }, [open, tenant, reset]);

    if (!open) {
        return null;
    }

    const isEdit = Boolean(tenant);

    const onSubmit = async (values: ITenantForm) => {
        const payload: ITenantForm = {
            name: values.name,
            domain: values.domain,
            isActive: values.isActive,
        };

        console.log(isEdit ? "Update Tenant Payload:" : "Create Tenant Payload:", payload);

        /*
         * Create: POST /api/tenants
         * Update: PUT /api/tenants/{id}
         *
         * RTK Query mutation will be added here.
         */

        // onClose();
    };

    const handleCancel = () => {
        reset();
        onClose();
    };

    return (
        <FormProvider {...form}>
            <div className="modal-overlay" onMouseDown={handleCancel}>
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="tenant-modal-title"
                    className="border-border bg-card flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border shadow-2xl"
                    onMouseDown={(event) => event.stopPropagation()}
                >
                    {/* Header */}

                    <div className="border-border flex items-center justify-between border-b px-5 py-4 sm:px-6">
                        <div className="flex items-center gap-3">
                            <div className="bg-primary-50 text-primary flex size-11 items-center justify-center rounded-xl">
                                <Building2 className="size-5" />
                            </div>

                            <div>
                                <h2 id="tenant-modal-title" className="text-foreground text-xl font-bold tracking-tight">
                                    {isEdit ? "Edit Tenant" : "Create Tenant"}
                                </h2>

                                <p className="text-muted mt-0.5 text-sm">{isEdit ? "Update tenant information." : "Create a new tenant for the system."}</p>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={handleCancel}
                            aria-label="Close"
                            className="text-muted hover:bg-muted-background hover:text-foreground inline-flex size-9 cursor-pointer items-center justify-center rounded-lg transition-colors"
                        >
                            <X className="size-5" />
                        </button>
                    </div>

                    {/* Form */}

                    <form onSubmit={handleSubmit(onSubmit)} className="flex min-h-0 flex-1 flex-col">
                        <div className="min-h-0 flex-1 overflow-y-auto p-5 sm:p-6">
                            <div className="space-y-5">
                                <div>
                                    <h3 className="text-foreground text-base font-semibold">Tenant Information</h3>

                                    <p className="text-muted mt-1 text-xs">Enter the basic tenant details.</p>
                                </div>

                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                    <div>
                                        <FormField<ITenantForm> name="name" label="Tenant Name" placeholder="Enter tenant name" required autoComplete="off" />
                                    </div>

                                    <div>
                                        <FormField<ITenantForm> name="domain" label="Domain" placeholder="e.g. acme.edu" required autoComplete="off" />
                                    </div>
                                </div>

                                <div className="border-border bg-muted-background/30 rounded-xl border p-4">
                                    <FormCheckbox name="isActive" label="Active Tenant" />

                                    <p className="text-muted mt-1 pl-7 text-xs">Inactive tenants will not be available for normal system use.</p>
                                </div>
                            </div>
                        </div>

                        {/* Footer */}

                        <div className="border-border bg-muted-background/30 flex flex-col-reverse gap-3 border-t p-5 sm:flex-row sm:justify-end sm:p-6">
                            <Button type="cancel" size="md" onClick={handleCancel}>
                                Cancel
                            </Button>

                            <Button type="submit" size="md">
                                {isEdit ? "Update Tenant" : "Create Tenant"}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </FormProvider>
    );
}
