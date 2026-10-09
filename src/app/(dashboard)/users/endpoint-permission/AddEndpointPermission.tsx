"use client";

import { useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { X, ShieldCheck } from "lucide-react";

import { Button } from "@/components/common/buttons";
import { FormField } from "@/components/form/FormField";
import { FormSelect } from "@/components/form/FormSelect";

import type { IEndpointPermission, IEndpointPermissionForm } from "./endpoint-permission.types";

interface AddEndpointPermissionProps {
    open: boolean;
    onClose: () => void;
    onSubmit: (data: IEndpointPermissionForm, id?: string) => void;
    permissions: { label: string; value: string }[];
    endpointPermission?: IEndpointPermission | null;
    loading?: boolean;
}

const httpMethodOptions = [
    { label: "GET", value: "GET" },
    { label: "POST", value: "POST" },
    { label: "PUT", value: "PUT" },
    { label: "PATCH", value: "PATCH" },
    { label: "DELETE", value: "DELETE" },
];

export default function AddEndpointPermission({ open, onClose, onSubmit, permissions, endpointPermission, loading = false }: AddEndpointPermissionProps) {
    const isEditing = Boolean(endpointPermission);

    const methods = useForm<IEndpointPermissionForm>({
        defaultValues: {
            endpoint: "",
            httpMethod: "GET",
            permissionId: "",
            description: "",
        },
    });

    const { handleSubmit, reset } = methods;

    useEffect(() => {
        if (!open) return;

        reset({
            endpoint: endpointPermission?.endpoint ?? "",
            httpMethod: endpointPermission?.httpMethod ?? "GET",
            permissionId: endpointPermission?.permissionId ?? "",
            description: endpointPermission?.description ?? "",
        });
    }, [open, endpointPermission, reset]);

    if (!open) return null;

    const handleFormSubmit = (data: IEndpointPermissionForm) => {
        onSubmit(data, endpointPermission?.id);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="border-border bg-card w-full max-w-2xl overflow-hidden rounded-2xl border shadow-xl">
                <div className="border-border flex items-center justify-between border-b px-6 py-5">
                    <div className="flex items-center gap-3">
                        <div className="bg-primary/10 text-primary flex size-10 items-center justify-center rounded-xl">
                            <ShieldCheck size={20} />
                        </div>

                        <div>
                            <h2 className="text-foreground text-lg font-semibold">{isEditing ? "Edit Endpoint Permission" : "Create Endpoint Permission"}</h2>

                            <p className="text-muted text-sm">Configure endpoint access requirements.</p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={loading}
                        aria-label="Close modal"
                        className="text-muted hover:bg-muted-background hover:text-foreground rounded-lg p-2 transition disabled:opacity-50"
                    >
                        <X size={20} />
                    </button>
                </div>

                <FormProvider {...methods}>
                    <form onSubmit={handleSubmit(handleFormSubmit)}>
                        <div className="grid grid-cols-1 gap-5 px-6 py-6 sm:grid-cols-2">
                            <div className="sm:col-span-2">
                                <FormField<IEndpointPermissionForm> name="endpoint" label="API Endpoint" placeholder="/api/courses" required disabled={isEditing || loading} />
                            </div>

                            <FormSelect<IEndpointPermissionForm>
                                name="httpMethod"
                                label="HTTP Method"
                                options={httpMethodOptions}
                                placeholder="Select method"
                                required
                                disabled={isEditing || loading}
                            />

                            <FormSelect<IEndpointPermissionForm>
                                name="permissionId"
                                label="Required Permission"
                                options={permissions}
                                placeholder="Select permission"
                                required
                                disabled={isEditing || loading}
                            />

                            <div className="sm:col-span-2">
                                <FormField<IEndpointPermissionForm> name="description" label="Description" placeholder="Requires Courses.Create" required disabled={loading} />
                            </div>
                        </div>

                        <div className="border-border flex justify-end gap-3 border-t px-6 py-4">
                            <Button type="cancel" onClick={onClose} disabled={loading}>
                                Cancel
                            </Button>

                            <Button type="submit" loading={loading} loadingText="Saving...">
                                {isEditing ? "Save Changes" : "Create Mapping"}
                            </Button>
                        </div>
                    </form>
                </FormProvider>
            </div>
        </div>
    );
}
