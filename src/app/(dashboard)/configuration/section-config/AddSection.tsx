
"use client";

import * as React from "react";
import { Layers, X } from "lucide-react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/common/buttons";
import {
    FormField,
    FormCheckbox,
    FormSelect,
} from "@/components/form";

import type {
    IClassOption,
    ISectionConfiguration,
    ISectionConfigurationForm,
} from "./section-configuration.types";

import { sectionConfigurationSchema } from "./section-configuration.schema";

interface AddSectionProps {
    open: boolean;
    onClose: () => void;
    onSubmit: (
        data: ISectionConfigurationForm,
        id?: string
    ) => void;
    sectionItem?: ISectionConfiguration | null;
    classes: IClassOption[];
}

export default function AddSection({
    open,
    onClose,
    onSubmit,
    sectionItem = null,
    classes,
}: AddSectionProps) {
    const form = useForm<ISectionConfigurationForm>({
        resolver: zodResolver(sectionConfigurationSchema),
        defaultValues: {
            sl: "",
            className: "",
            sectionName: "",
            isActive: true,
        },
        mode: "onBlur",
    });

    const { handleSubmit, reset } = form;
    const isEdit = Boolean(sectionItem);

    React.useEffect(() => {
        if (!open) return;

        reset({
            sl: sectionItem ? String(sectionItem.sl) : "",
            className: sectionItem?.className ?? "",
            sectionName: sectionItem?.sectionName ?? "",
            isActive: sectionItem?.isActive ?? true,
        });
    }, [open, sectionItem, reset]);

    const handleCancel = () => {
        reset({
            sl: "",
            className: "",
            sectionName: "",
            isActive: true,
        });

        onClose();
    };

    const handleFormSubmit = (
        values: ISectionConfigurationForm
    ) => {
        onSubmit(
            {
                sl: values.sl.trim(),
                className: values.className,
                sectionName: values.sectionName.trim(),
                isActive: values.isActive,
            },
            sectionItem?.id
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
                    aria-labelledby="section-modal-title"
                    className="modal-content modal-content-open border-border bg-card flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border shadow-2xl"
                    onMouseDown={(event) =>
                        event.stopPropagation()
                    }
                >
                    {/* Header */}
                    <div className="border-border flex items-center justify-between border-b px-5 py-4 sm:px-6">
                        <div className="flex items-center gap-3">
                            <div className="bg-primary/10 text-primary flex size-11 items-center justify-center rounded-xl">
                                <Layers className="size-5" />
                            </div>

                            <div>
                                <h2
                                    id="section-modal-title"
                                    className="text-foreground text-xl font-bold tracking-tight"
                                >
                                    {isEdit
                                        ? "Edit Section"
                                        : "Create Section"}
                                </h2>

                                <p className="text-muted mt-0.5 text-sm">
                                    {isEdit
                                        ? "Update section configuration."
                                        : "Add a new section to a class."}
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
                            <FormField<ISectionConfigurationForm>
                                name="sl"
                                label="Serial Number"
                                type="number"
                                required
                            />

                            <FormSelect<ISectionConfigurationForm>
                                name="className"
                                label="Class Name"
                                options={classes}
                                required
                            />

                            <FormField<ISectionConfigurationForm>
                                name="sectionName"
                                label="Section Name"
                                required
                                autoComplete="off"
                            />

                            <FormCheckbox<ISectionConfigurationForm>
                                name="isActive"
                                label="Active Section"
                            />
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

                            <Button type="submit" size="md">
                                {isEdit
                                    ? "Update Section"
                                    : "Create Section"}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </FormProvider>
    );
}
