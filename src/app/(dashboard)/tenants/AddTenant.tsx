
"use client";

import * as React from "react";
import { Building2, X } from "lucide-react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/common/buttons";
import { FormField } from "@/components/form";

import type { ITenant, ITenantForm } from "./tenant.types";
import { tenantSchema } from "./tenant.schema";

interface AddTenantProps {
    open: boolean;
    onClose: () => void;
    onSubmit: (data: ITenantForm, id?: string) => void;
    tenant?: ITenant | null;
    isLoading: boolean;
}

export default function AddTenant({
    open,
    onClose,
    onSubmit,
    tenant = null,
    isLoading = false,
}: AddTenantProps) {
    const form = useForm<ITenantForm>({
        resolver: zodResolver(tenantSchema),
        defaultValues: {
            name: "",
            subdomain: "",
            adminEmail: "",
            adminPassword: "",
            adminName: "",
        },
        mode: "onBlur",
    });

    const { handleSubmit, reset } = form;

    const isEdit = Boolean(tenant);

    React.useEffect(() => {
        if (!open) return;

        reset({
            name: tenant?.name ?? "",
            subdomain: tenant?.subdomain ?? "",
            adminEmail: tenant?.adminEmail ?? "",
            adminPassword: "",
            adminName: tenant?.adminName ?? "",
        });
    }, [open, tenant, reset]);

    const handleCancel = () => {
        reset();
        onClose();
    };

    const handleFormSubmit = (values: ITenantForm) => {
        const payload: ITenantForm = {
            name: values.name.trim(),
            subdomain: values.subdomain.trim().toLowerCase(),
            adminEmail: values.adminEmail.trim(),
            adminPassword: values.adminPassword,
            adminName: values.adminName.trim(),
        };

        onSubmit(payload, tenant?.id);
    };

    if (!open) return null;

    return (
        <FormProvider {...form}>
            <div
                className="modal-overlay modal-overlay-open"
                onMouseDown={handleCancel}
            >
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="tenant-modal-title"
                    className="modal-content modal-content-open border-border bg-card flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border shadow-2xl"
                    onMouseDown={(event) => event.stopPropagation()}
                >
                    {/* Header */}
                    <div className="border-border flex items-center justify-between border-b px-5 py-4 sm:px-6">
                        <div className="flex items-center gap-3">
                            <div className="bg-primary/10 text-primary flex size-11 items-center justify-center rounded-xl">
                                <Building2 className="size-5" />
                            </div>

                            <div>
                                <h2
                                    id="tenant-modal-title"
                                    className="text-foreground text-xl font-bold tracking-tight"
                                >
                                    {isEdit ? "Edit Tenant" : "Create Tenant"}
                                </h2>

                                <p className="text-muted mt-0.5 text-sm">
                                    {isEdit
                                        ? "Update tenant information."
                                        : "Register a new organization and its administrator."}
                                </p>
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
                    <form
                        onSubmit={handleSubmit(handleFormSubmit)}
                        className="flex min-h-0 flex-1 flex-col"
                    >
                        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">

                            {/* Tenant Information */}
                            <div className="space-y-4">
                                <h3 className="text-foreground text-sm font-semibold">
                                    Tenant Information
                                </h3>

                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                    <FormField<ITenantForm>
                                        name="name"
                                        label="Tenant Name"
                                        required
                                        autoComplete="off"
                                    />

                                    <FormField<ITenantForm>
                                        name="subdomain"
                                        label="Subdomain"
                                        required
                                        autoComplete="off"
                                        placeholder="acme"
                                    />
                                </div>
                            </div>

                            <div className="border-border border-t" />

                            {/* Administrator Information */}
                            <div className="space-y-4">
                                <h3 className="text-foreground text-sm font-semibold">
                                    Administrator Information
                                </h3>

                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                    <FormField<ITenantForm>
                                        name="adminName"
                                        label="Admin Name"
                                        required
                                        autoComplete="name"
                                    />

                                    <FormField<ITenantForm>
                                        name="adminEmail"
                                        label="Admin Email"
                                        required
                                        autoComplete="email"
                                    />

                                    <div className="sm:col-span-2">
                                        <FormField<ITenantForm>
                                            name="adminPassword"
                                            label="Admin Password"
                                            required={!isEdit}
                                            type="password"
                                            autoComplete="new-password"
                                            placeholder={
                                                isEdit
                                                    ? "Enter a new password"
                                                    : "Enter admin password"
                                            }
                                        />

                                        {isEdit && (
                                            <p className="text-muted mt-1 text-xs">
                                                Leave blank if your API supports
                                                keeping the existing password.
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="border-border bg-muted-background/30 flex flex-col-reverse gap-3 border-t p-5 sm:flex-row sm:justify-end sm:p-6">
                            <Button
                                type="cancel"
                                size="md"
                                onClick={handleCancel}
                            >
                                Cancel
                            </Button>

                            <Button
                                type="submit"
                                size="md"
                                disabled={isLoading}
                            >
                                {isLoading
                                    ? isEdit ? "Updating..." : "Creating..."
                                    : isEdit ? "Update Tenant" : "Create Tenant"}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </FormProvider>
    );
}
