"use client";

import * as React from "react";

import { UserPlus, X } from "lucide-react";

import { FormProvider, useForm } from "react-hook-form";

import { Button } from "@/components/common/buttons";

import { FormCheckbox, FormField, FormSelect } from "@/components/form";

import type { IUserForm } from "./user.types";
import { zodResolver } from "@hookform/resolvers/zod";
import { userSchema } from "./user.schema";

interface AddUserProps {
    open: boolean;
    onClose: () => void;
    user?: IUserForm | null;
}

export default function AddUser({ open, onClose, user = null }: AddUserProps) {
    const dummyTenants = [
        {
            id: "tenant-001",
            name: "Acme Education",
            domain: "acme.edu",
        },
        {
            id: "tenant-002",
            name: "ABC School",
            domain: "abc.edu",
        },
        {
            id: "tenant-003",
            name: "Demo College",
            domain: "demo.edu",
        },
    ];

    const form = useForm<IUserForm>({
        resolver: zodResolver(userSchema),
        mode: "onBlur",
        defaultValues: {
            tenantId: user?.tenantId ?? "",
            username: user?.username ?? "",
            email: user?.email ?? "",
            firstName: user?.firstName ?? "",
            lastName: user?.lastName ?? "",
            isActive: user?.isActive ?? true,
            password: "",
        },
    });

    const { handleSubmit, reset } = form;

    React.useEffect(() => {
        if (!open) {
            return;
        }

        reset({
            tenantId: user?.tenantId ?? "",
            username: user?.username ?? "",
            email: user?.email ?? "",
            firstName: user?.firstName ?? "",
            lastName: user?.lastName ?? "",
            isActive: user?.isActive ?? true,
            password: "",
        });
    }, [open, user, reset]);

    if (!open) {
        return null;
    }

    const isEdit = Boolean(user);

    const onSubmit = async (values: IUserForm) => {
        if (isEdit) {
            const payload = {
                email: values.email.trim(),
                firstName: values.firstName.trim(),
                lastName: values.lastName.trim(),
                isActive: values.isActive,
            };

            console.log("Update User Payload:", payload);

            /*
             * PUT /api/users/{id}
             *
             * RTK Query will be added here.
             */
        } else {
            const payload: IUserForm = {
                ...values,
                username: values.username.trim(),
                email: values.email.trim(),
                firstName: values.firstName.trim(),
                lastName: values.lastName.trim(),
            };

            console.log("Create User Payload:", payload);

            /*
             * POST /api/users
             *
             * RTK Query will be added here.
             */
        }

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
                    aria-labelledby="user-modal-title"
                    className="border-border bg-card flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border shadow-2xl"
                    onMouseDown={(event) => event.stopPropagation()}
                >
                    {/* Header */}

                    <div className="border-border flex items-center justify-between border-b px-5 py-4 sm:px-6">
                        <div className="flex items-center gap-3">
                            <div className="bg-primary-50 text-primary flex size-11 items-center justify-center rounded-xl">
                                <UserPlus className="size-5" />
                            </div>

                            <div>
                                <h2 id="user-modal-title" className="text-foreground text-xl font-bold tracking-tight">
                                    {isEdit ? "Edit User" : "Create User"}
                                </h2>

                                <p className="text-muted mt-0.5 text-sm">{isEdit ? "Update user information." : "Create a new system user."}</p>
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
                            <div className="space-y-6">
                                {/* Basic Information */}

                                <div>
                                    <h3 className="text-foreground text-base font-semibold">User Information</h3>

                                    <p className="text-muted mt-1 text-xs">Enter the basic user details.</p>
                                </div>

                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                    <FormField<IUserForm> name="firstName" label="First Name" required autoComplete="given-name" />

                                    <FormField<IUserForm> name="lastName" label="Last Name" required autoComplete="family-name" />

                                    <FormField<IUserForm> name="username" label="Username" required autoComplete="username" disabled={isEdit} />

                                    <FormField<IUserForm> name="email" label="Email" type="email" required autoComplete="email" />
                                </div>

                                {/* Tenant */}

                                {!isEdit && (
                                    <div>
                                        <FormSelect
                                            name="tenantId"
                                            label="Tenant"
                                            placeholder="Select a tenant"
                                            required
                                            options={dummyTenants.map((tenant) => ({
                                                label: `${tenant.name} (${tenant.domain})`,
                                                value: tenant.id,
                                            }))}
                                        />
                                    </div>
                                )}

                                {/* Password */}

                                {!isEdit && (
                                    <div>
                                        <FormField<IUserForm> name="password" label="Password" type="password" required autoComplete="new-password" />

                                        <p className="text-muted mt-1 text-xs">Set the initial password for the user.</p>
                                    </div>
                                )}

                                {/* Status */}

                                <div className="border-border bg-muted-background/30 rounded-xl border p-4">
                                    <FormCheckbox name="isActive" label="Active User" />

                                    <p className="text-muted mt-1 pl-7 text-xs">Inactive users will not be available for normal system use.</p>
                                </div>
                            </div>
                        </div>

                        {/* Footer */}

                        <div className="border-border bg-muted-background/30 flex flex-col-reverse gap-3 border-t p-5 sm:flex-row sm:justify-end sm:p-6">
                            <Button type="cancel" size="md" onClick={handleCancel}>
                                Cancel
                            </Button>

                            <Button type="submit" size="md">
                                {isEdit ? "Update User" : "Create User"}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </FormProvider>
    );
}
