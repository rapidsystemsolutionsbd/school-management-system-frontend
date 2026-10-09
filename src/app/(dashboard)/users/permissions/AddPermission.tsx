"use client";

import * as React from "react";

import { KeyRound, X } from "lucide-react";

import { FormProvider, useForm } from "react-hook-form";

import { Button } from "@/components/common/buttons";

import { FormField } from "@/components/form";

import type { IPermissionForm } from "./permission.types";

interface AddPermissionProps {
    open: boolean;
    onClose: () => void;
    permission?: IPermissionForm | null;
}

export default function AddPermission({ open, onClose, permission = null }: AddPermissionProps) {
    const form = useForm<IPermissionForm>({
        defaultValues: {
            name: permission?.name ?? "",
            description: permission?.description ?? "",
        },
    });

    const { handleSubmit, reset } = form;

    React.useEffect(() => {
        if (!open) {
            return;
        }

        reset({
            name: permission?.name ?? "",
            description: permission?.description ?? "",
        });
    }, [open, permission, reset]);

    if (!open) {
        return null;
    }

    const isEdit = Boolean(permission);

    const onSubmit = async (values: IPermissionForm) => {
        const payload: IPermissionForm = {
            name: values.name.trim(),
            description: values.description.trim(),
        };

        console.log(isEdit ? "Update Permission Payload:" : "Create Permission Payload:", payload);

        /*
         * Create:
         * POST /api/permissions
         *
         * Update:
         * PUT /api/permissions/{id}
         *
         * RTK Query will be added here.
         */

        onClose();
    };

    const handleCancel = () => {
        reset();
        onClose();
    };

    return (
        <FormProvider {...form}>
            <div className="bg-foreground/40 fixed inset-0 z-100 flex items-center justify-center p-4 backdrop-blur-sm" onMouseDown={handleCancel}>
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="permission-modal-title"
                    className="border-border bg-card flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border shadow-2xl"
                    onMouseDown={(event) => event.stopPropagation()}
                >
                    {/* Header */}

                    <div className="border-border flex items-center justify-between border-b px-5 py-4 sm:px-6">
                        <div className="flex items-center gap-3">
                            <div className="bg-primary-50 text-primary flex size-11 items-center justify-center rounded-xl">
                                <KeyRound className="size-5" />
                            </div>

                            <div>
                                <h2 id="permission-modal-title" className="text-foreground text-xl font-bold tracking-tight">
                                    {isEdit ? "Edit Permission" : "Create Permission"}
                                </h2>

                                <p className="text-muted mt-0.5 text-sm">{isEdit ? "Update permission information." : "Create a new permission for the system."}</p>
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
                                    <h3 className="text-foreground text-base font-semibold">Permission Information</h3>

                                    <p className="text-muted mt-1 text-xs">Enter the basic permission details.</p>
                                </div>

                                <div className="space-y-5">
                                    <FormField<IPermissionForm> name="name" label="Permission Name" placeholder="e.g. Courses.Create" required autoComplete="off" />

                                    <FormField<IPermissionForm> name="description" label="Description" placeholder="Describe what this permission allows." required autoComplete="off" />
                                </div>
                            </div>
                        </div>

                        {/* Footer */}

                        <div className="border-border bg-muted-background/30 flex flex-col-reverse gap-3 border-t p-5 sm:flex-row sm:justify-end sm:p-6">
                            <Button type="cancel" size="md" onClick={handleCancel}>
                                Cancel
                            </Button>

                            <Button type="submit" size="md">
                                {isEdit ? "Update Permission" : "Create Permission"}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </FormProvider>
    );
}
