"use client";

import * as React from "react";

import { KeyRound, X } from "lucide-react";

import { FormProvider, useForm } from "react-hook-form";

import { Button } from "@/components/common/buttons";

import { FormSelect } from "@/components/form/FormSelect";

import type { IUserPermission, IUserPermissionForm } from "./user-permission.types";
import { zodResolver } from "@hookform/resolvers/zod";
import { userPermissionSchema } from "./user-permission.schema";

interface AddUserPermissionProps {
    open: boolean;
    onClose: () => void;
    onSubmit: (data: IUserPermissionForm) => void;
    users: { label: string; value: string }[];
    permissions: { label: string; value: string }[];
    userPermission?: IUserPermission | null;
    loading?: boolean;
}

export default function AddUserPermission({ open, onClose, onSubmit, users, permissions, userPermission = null, loading = false }: AddUserPermissionProps) {
    const methods = useForm<IUserPermissionForm>({
        resolver: zodResolver(userPermissionSchema),
        defaultValues: {
            userId: "",
            permissionId: "",
        },
        mode: "onBlur",
    });
    const { handleSubmit, reset } = methods;

    const isEditMode = Boolean(userPermission);

    React.useEffect(() => {
        if (!open) {
            return;
        }

        reset({
            userId: userPermission?.userId ?? "",
            permissionId: userPermission?.permissionId ?? "",
        });
    }, [open, userPermission, reset]);

    const handleCancel = () => {
        if (loading) {
            return;
        }

        reset({
            userId: "",
            permissionId: "",
        });

        onClose();
    };

    const handleFormSubmit = (data: IUserPermissionForm) => {
        onSubmit(data);
    };

    if (!open) {
        return null;
    }

    return (
        <FormProvider {...methods}>
            <div className="modal-overlay" onMouseDown={handleCancel}>
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="user-permission-modal-title"
                    className="border-border bg-card flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border shadow-2xl"
                    onMouseDown={(event) => event.stopPropagation()}
                >
                    {/* Header */}

                    <div className="border-border flex items-center justify-between border-b px-5 py-4 sm:px-6">
                        <div className="flex items-center gap-3">
                            <div className="bg-primary-50 text-primary flex size-11 items-center justify-center rounded-xl">
                                <KeyRound className="size-5" />
                            </div>

                            <div>
                                <h2 id="user-permission-modal-title" className="text-foreground text-xl font-bold tracking-tight">
                                    {isEditMode ? "Edit User Permission" : "Grant User Permission"}
                                </h2>

                                <p className="text-muted mt-0.5 text-sm">{isEditMode ? "Update the user's assigned permission." : "Give a user direct access to a permission."}</p>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={handleCancel}
                            disabled={loading}
                            aria-label="Close"
                            className="text-muted hover:bg-muted-background hover:text-foreground inline-flex size-9 cursor-pointer items-center justify-center rounded-lg transition-colors disabled:pointer-events-none disabled:opacity-50"
                        >
                            <X className="size-5" />
                        </button>
                    </div>

                    {/* Form */}

                    <form onSubmit={handleSubmit(handleFormSubmit)} className="flex min-h-0 flex-1 flex-col">
                        <div className="min-h-0 flex-1 overflow-y-auto p-5 sm:p-6">
                            <section>
                                <div className="grid grid-cols-1 gap-5">
                                    <FormSelect<IUserPermissionForm> name="userId" label="User" options={users} placeholder="Select a user" required />

                                    <FormSelect<IUserPermissionForm> name="permissionId" label="Permission" options={permissions} placeholder="Select a permission" required />
                                </div>
                            </section>
                        </div>

                        {/* Footer */}

                        <div className="border-border bg-muted-background/30 flex flex-col-reverse gap-3 border-t p-5 sm:flex-row sm:justify-end sm:p-6">
                            <Button type="cancel" size="md" onClick={handleCancel} disabled={loading}>
                                Cancel
                            </Button>

                            <Button type="submit" size="md" loading={loading} loadingText={isEditMode ? "Updating..." : "Granting..."}>
                                {isEditMode ? "Update Permission" : "Grant Permission"}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </FormProvider>
    );
}
