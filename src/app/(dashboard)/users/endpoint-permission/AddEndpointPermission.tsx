"use client";

import { useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { X, ShieldCheck, Lock } from "lucide-react";

import { Button } from "@/components/common/buttons";
import { FormField } from "@/components/form/FormField";
import { FormSelect } from "@/components/form/FormSelect";

import type { IEndpointPermission, IEndpointPermissionForm } from "./endpoint-permission.types";
import { zodResolver } from "@hookform/resolvers/zod";
import { endpointPermissionSchema } from "./endpoint-permission.schema";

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
        resolver: zodResolver(endpointPermissionSchema),
        defaultValues: {
            endpoint: "",
            httpMethod: "GET",
            permissionId: "",
            description: "",
        },
        mode: "onBlur",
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

    const handleCancel = () => {
        if (loading) return;
        reset();
        onClose();
    };

    if (!open) return null;

    const handleFormSubmit = (data: IEndpointPermissionForm) => {
        onSubmit(data, endpointPermission?.id);
    };

    return (
        <div className="modal-overlay" onMouseDown={handleCancel}>
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="endpoint-permission-modal-title"
                onMouseDown={(event) => event.stopPropagation()}
                className="border-border bg-card flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border shadow-2xl"
            >
                <div className="border-border flex items-center justify-between border-b px-5 py-4 sm:px-6">
                    <div className="flex items-center gap-3">
                        <div className="bg-primary-50 text-primary flex size-11 items-center justify-center rounded-xl">
                            <ShieldCheck size={22} />
                        </div>

                        <div>
                            <h2 id="endpoint-permission-modal-title" className="text-foreground text-xl font-bold tracking-tight">
                                {isEditing ? "Edit Endpoint Permission" : "Create Endpoint Permission"}
                            </h2>
                            <p className="text-muted mt-0.5 text-sm">Configure endpoint access requirements.</p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={handleCancel}
                        disabled={loading}
                        aria-label="Close modal"
                        className="text-muted hover:bg-muted-background hover:text-foreground inline-flex size-9 cursor-pointer items-center justify-center rounded-lg transition-colors disabled:pointer-events-none disabled:opacity-50"
                    >
                        <X size={20} />
                    </button>
                </div>

                <FormProvider {...methods}>
                    <form onSubmit={handleSubmit(handleFormSubmit)} className="flex min-h-0 flex-1 flex-col">
                        <div className="min-h-0 flex-1 space-y-6 overflow-y-auto p-5 sm:p-6">
                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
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
                        </div>

                        <div className="border-border bg-muted-background/30 flex flex-col-reverse gap-3 border-t p-5 sm:flex-row sm:justify-end sm:p-6">
                            <Button type="cancel" onClick={handleCancel} disabled={loading} size="md">
                                Cancel
                            </Button>

                            <Button type="submit" loading={loading} loadingText="Saving..." size="md">
                                {isEditing ? "Save Changes" : "Create Mapping"}
                            </Button>
                        </div>
                    </form>
                </FormProvider>
            </div>
        </div>
    );
}
