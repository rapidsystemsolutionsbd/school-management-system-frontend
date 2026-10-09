"use client";

import { useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { KeyRound, X } from "lucide-react";

import { Button } from "@/components/common/buttons";
import { FormSelect } from "@/components/form/FormSelect";

import type { IUserPermission, IUserPermissionForm } from "./user-permission.types";

interface AddUserPermissionProps {
    open: boolean;
    onClose: () => void;
    onSubmit: (data: IUserPermissionForm) => void;
    users: { label: string; value: string }[];
    permissions: { label: string; value: string }[];
    userPermission?: IUserPermission | null;
    loading?: boolean;
}

export default function AddUserPermission({ open, onClose, onSubmit, users, permissions, userPermission, loading = false }: AddUserPermissionProps) {
    const methods = useForm<IUserPermissionForm>({
        defaultValues: {
            userId: "",
            permissionId: "",
        },
    });

    const { handleSubmit, reset } = methods;

    useEffect(() => {
        if (open) {
            reset({
                userId: userPermission?.userId ?? "",
                permissionId: userPermission?.permissionId ?? "",
            });
        }
    }, [open, userPermission, reset]);

    if (!open) return null;

    const handleFormSubmit = (data: IUserPermissionForm) => {
        onSubmit(data);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="border-border bg-card w-full max-w-2xl overflow-hidden rounded-2xl border shadow-xl">
                {/* Header */}
                <div className="border-border flex items-center justify-between border-b px-6 py-5">
                    <div className="flex items-center gap-3">
                        <div className="bg-primary/10 text-primary flex size-10 items-center justify-center rounded-xl">
                            <KeyRound size={20} />
                        </div>

                        <div>
                            <h2 className="text-foreground text-lg font-semibold">Grant User Permission</h2>

                            <p className="text-muted text-sm">Give a user direct access to a permission.</p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={loading}
                        className="text-muted hover:bg-muted-background hover:text-foreground rounded-lg p-2 transition disabled:opacity-50"
                        aria-label="Close modal"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Form */}
                <FormProvider {...methods}>
                    <form onSubmit={handleSubmit(handleFormSubmit)}>
                        <div className="grid grid-cols-1 gap-5 px-6 py-6">
                            <FormSelect<IUserPermissionForm> name="userId" label="User" options={users} placeholder="Select a user" required />

                            <FormSelect<IUserPermissionForm> name="permissionId" label="Permission" options={permissions} placeholder="Select a permission" required />
                        </div>

                        {/* Footer */}
                        <div className="border-border flex justify-end gap-3 border-t px-6 py-4">
                            <Button type="cancel" onClick={onClose} disabled={loading}>
                                Cancel
                            </Button>

                            <Button type="submit" loading={loading} loadingText="Granting...">
                                Grant Permission
                            </Button>
                        </div>
                    </form>
                </FormProvider>
            </div>
        </div>
    );
}
