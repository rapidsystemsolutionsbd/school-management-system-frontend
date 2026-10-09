"use client";

import { useEffect } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { X, UserRoundCog } from "lucide-react";

import { Button } from "@/components/common/buttons";
import { FormField } from "@/components/form/FormField";
import { FormSelect } from "@/components/form/FormSelect";

import type { IUserRole, IUserRoleForm } from "./user-role.types";

interface AddUserRoleProps {
    open: boolean;
    onClose: () => void;
    onSubmit: (data: IUserRoleForm) => void;
    users: { label: string; value: string }[];
    roles: { label: string; value: string }[];
    userRole?: IUserRole | null;
    loading?: boolean;
}

export default function AddUserRole({ open, onClose, onSubmit, users, roles, userRole, loading = false }: AddUserRoleProps) {
    const methods = useForm<IUserRoleForm>({
        defaultValues: {
            userId: "",
            roleId: "",
        },
    });

    const { handleSubmit, reset } = methods;

    useEffect(() => {
        if (open) {
            reset({
                userId: userRole?.userId ?? "",
                roleId: userRole?.roleId ?? "",
            });
        }
    }, [open, userRole, reset]);

    if (!open) return null;

    const handleFormSubmit = (data: IUserRoleForm) => {
        onSubmit(data);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="border-border bg-card w-full max-w-2xl overflow-hidden rounded-2xl border shadow-xl">
                {/* Header */}
                <div className="border-border flex items-center justify-between border-b px-6 py-5">
                    <div className="flex items-center gap-3">
                        <div className="bg-primary/10 text-primary flex h-10 w-10 items-center justify-center rounded-xl">
                            <UserRoundCog size={20} />
                        </div>

                        <div>
                            <h2 className="text-foreground text-lg font-semibold">{userRole ? "Edit User Role" : "Assign Role to User"}</h2>
                            <p className="text-muted text-sm">Assign a system role to a user.</p>
                        </div>
                    </div>

                    <button type="button" onClick={onClose} className="text-muted hover:bg-muted-background hover:text-foreground rounded-lg p-2 transition" aria-label="Close modal">
                        <X size={20} />
                    </button>
                </div>

                {/* Form */}
                <FormProvider {...methods}>
                    <form onSubmit={handleSubmit(handleFormSubmit)}>
                        <div className="grid grid-cols-1 gap-5 px-6 py-6">
                            <FormSelect<IUserRoleForm> name="userId" label="User" options={users} placeholder="Select a user" required />

                            <FormSelect<IUserRoleForm> name="roleId" label="Role" options={roles} placeholder="Select a role" required />
                        </div>

                        {/* Footer */}
                        <div className="border-border flex justify-end gap-3 border-t px-6 py-4">
                            <Button type="cancel" onClick={onClose} disabled={loading}>
                                Cancel
                            </Button>

                            <Button type="submit" loading={loading} loadingText="Saving...">
                                Assign Role
                            </Button>
                        </div>
                    </form>
                </FormProvider>
            </div>
        </div>
    );
}
