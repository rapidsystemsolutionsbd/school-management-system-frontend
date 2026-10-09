"use client";

import * as React from "react";

import { Shield, Lock, X } from "lucide-react";

import { FormProvider, useForm } from "react-hook-form";

import { Button } from "@/components/common/buttons";

import { FormField } from "@/components/form";

import type { IRole, IRoleForm } from "./role.types";

import { ROLE_DEFAULT_VALUES } from "./role.constants";

import { useCreateRoleMutation, useUpdateRoleMutation } from "@/lib/api/role.api";

interface AddRoleProps {
    open: boolean;
    onClose: () => void;
    role?: IRole | null;
}

export default function AddRole({ open, onClose, role = null }: AddRoleProps) {
    const form = useForm<IRoleForm>({
        defaultValues: ROLE_DEFAULT_VALUES,
        mode: "onBlur",
    });

    const { reset, handleSubmit } = form;

    const [createRole, { isLoading: isCreating }] = useCreateRoleMutation();

    const [updateRole, { isLoading: isUpdating }] = useUpdateRoleMutation();

    const isEditMode = Boolean(role);
    const isSubmitting = isCreating || isUpdating;

    React.useEffect(() => {
        if (!open) {
            return;
        }

        reset({
            name: role?.name ?? "",
            description: role?.description ?? "",
        });
    }, [open, role, reset]);

    const handleCancel = () => {
        if (isSubmitting) {
            return;
        }

        reset(ROLE_DEFAULT_VALUES);
        onClose();
    };

    const onSubmit = async (values: IRoleForm) => {
        try {
            const payload = {
                name: values.name.trim(),
                description: values.description.trim(),
            };

            if (role) {
                await updateRole({
                    id: role.id,
                    body: payload,
                }).unwrap();
            } else {
                await createRole(payload).unwrap();
            }

            reset(ROLE_DEFAULT_VALUES);
            onClose();
        } catch (error) {
            console.error("Role save failed:", error);
        }
    };

    if (!open) {
        return null;
    }

    return (
        <FormProvider {...form}>
            <div className="modal-overlay" onMouseDown={handleCancel}>
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="role-modal-title"
                    className="max-w-3xlap border-border bg-card flex max-h-[92vh] w-full flex-col overflow-hidden rounded-2xl border shadow-2xl"
                    onMouseDown={(event) => event.stopPropagation()}
                >
                    {/* Header */}

                    <div className="border-border flex items-center justify-between border-b px-5 py-4 sm:px-6">
                        <div className="flex items-center gap-3">
                            <div className="bg-primary-50 text-primary flex size-11 items-center justify-center rounded-xl">
                                <Shield className="size-5" />
                            </div>

                            <div>
                                <h2 id="role-modal-title" className="text-foreground text-xl font-bold tracking-tight">
                                    {isEditMode ? "Edit Role" : "Create Role"}
                                </h2>

                                <p className="text-muted mt-0.5 text-sm">{isEditMode ? "Update role information." : "Create a new system role."}</p>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={handleCancel}
                            disabled={isSubmitting}
                            aria-label="Close"
                            className="text-muted hover:bg-muted-background hover:text-foreground inline-flex size-9 cursor-pointer items-center justify-center rounded-lg transition-colors disabled:pointer-events-none disabled:opacity-50"
                        >
                            <X className="size-5" />
                        </button>
                    </div>

                    {/* Form */}

                    <form onSubmit={handleSubmit(onSubmit)} className="flex min-h-0 flex-1 flex-col">
                        <div className="min-h-0 flex-1 overflow-y-auto p-5 sm:p-6">
                            <div className="space-y-6">
                                {/* Role Information */}

                                <section>
                                    <div className="border-border mb-5 flex items-center gap-3 border-b pb-4">
                                        <div className="bg-primary-50 text-primary flex size-9 items-center justify-center rounded-lg">
                                            <Lock className="size-4.5" />
                                        </div>

                                        <div>
                                            <h3 className="text-foreground text-base font-semibold">Role Information</h3>

                                            <p className="text-muted mt-0.5 text-xs">Enter the role details and its purpose.</p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                        <FormField<IRoleForm> name="name" label="Role Name" placeholder="e.g. Teacher" required autoComplete="off" />

                                        <FormField<IRoleForm> name="description" label="Description" placeholder="Describe this role" />
                                    </div>
                                </section>
                            </div>
                        </div>

                        {/* Footer */}

                        <div className="border-border bg-muted-background/30 flex flex-col-reverse gap-3 border-t p-5 sm:flex-row sm:justify-end sm:p-6">
                            <Button type="cancel" size="md" onClick={handleCancel}>
                                Cancel
                            </Button>

                            <Button type="submit" size="md" loading={isSubmitting} loadingText={isEditMode ? "Updating..." : "Creating..."}>
                                {isEditMode ? "Update Role" : "Create Role"}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </FormProvider>
    );
}
