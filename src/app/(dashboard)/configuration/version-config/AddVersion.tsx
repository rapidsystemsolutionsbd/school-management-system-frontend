"use client";

import * as React from "react";
import { Layers3, X } from "lucide-react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/common/buttons";
import { FormField, FormCheckbox } from "@/components/form";

import type {
    IVersionConfiguration,
    IVersionConfigurationForm,
} from "./version-configuration.types";

import { versionConfigurationSchema } from "./version-configuration.schema";

interface AddVersionProps {
    open: boolean;
    onClose: () => void;
    onSubmit: (data: IVersionConfigurationForm, id?: string) => void;
    versionItem?: IVersionConfiguration | null;
}

export default function AddVersion({
    open,
    onClose,
    onSubmit,
    versionItem = null,
}: AddVersionProps) {
    const form = useForm<IVersionConfigurationForm>({
        resolver: zodResolver(versionConfigurationSchema),
        defaultValues: {
            versionName: "",
            sl: "",
            isActive: true,
        },
        mode: "onBlur",
    });

    const { handleSubmit, reset } = form;
    const isEdit = Boolean(versionItem);

    React.useEffect(() => {
        if (!open) return;

        reset({
            versionName: versionItem?.versionName ?? "",
            sl: versionItem ? String(versionItem.sl) : "",
            isActive: versionItem?.isActive ?? true,
        });
    }, [open, versionItem, reset]);

    const handleCancel = () => {
        reset({
            versionName: "",
            sl: "",
            isActive: true,
        });
        onClose();
    };

    const handleFormSubmit = (values: IVersionConfigurationForm) => {
        onSubmit(
            {
                versionName: values.versionName.trim(),
                sl: values.sl.trim(),
                isActive: values.isActive,
            },
            versionItem?.id
        );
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
                    aria-labelledby="version-modal-title"
                    className="modal-content modal-content-open border-border bg-card flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border shadow-2xl"
                    onMouseDown={(event) => event.stopPropagation()}
                >
                    <div className="border-border flex items-center justify-between border-b px-5 py-4 sm:px-6">
                        <div className="flex items-center gap-3">
                            <div className="bg-primary/10 text-primary flex size-11 items-center justify-center rounded-xl">
                                <Layers3 className="size-5" />
                            </div>

                            <div>
                                <h2
                                    id="version-modal-title"
                                    className="text-foreground text-xl font-bold tracking-tight"
                                >
                                    {isEdit ? "Edit Version" : "Create Version"}
                                </h2>

                                <p className="text-muted mt-0.5 text-sm">
                                    {isEdit
                                        ? "Update version configuration."
                                        : "Add a new version to your school."}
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

                    <form
                        onSubmit={handleSubmit(handleFormSubmit)}
                        className="flex min-h-0 flex-1 flex-col"
                    >
                        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">
                            <FormField<IVersionConfigurationForm>
                                name="sl"
                                label="Serial Number"
                                type="number"
                                required
                            />
                            <FormField<IVersionConfigurationForm>
                                name="versionName"
                                label="Version Name"
                                required
                                autoComplete="off"
                            />

                            <FormCheckbox<IVersionConfigurationForm>
                                name="isActive"
                                label="Active Version"
                            />
                        </div>

                        <div className="border-border bg-muted-background/30 flex flex-col-reverse gap-3 border-t p-5 sm:flex-row sm:justify-end sm:p-6">
                            <Button type="cancel" size="md" onClick={handleCancel}>
                                Cancel
                            </Button>

                            <Button type="submit" size="md">
                                {isEdit ? "Update Version" : "Create Version"}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </FormProvider>
    );
}