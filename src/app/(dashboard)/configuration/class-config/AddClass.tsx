"use client";

import * as React from "react";
import { BookOpen, X } from "lucide-react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/common/buttons";
import { FormField, FormCheckbox } from "@/components/form";

import type {
    IClassConfiguration,
    IClassConfigurationForm,
} from "./class-configuration.types";

import { classConfigurationSchema } from "./class-configuration.schema";

interface AddClassProps {
    open: boolean;
    onClose: () => void;
    onSubmit: (
        data: IClassConfigurationForm,
        id?: string
    ) => void;
    classItem?: IClassConfiguration | null;
}

export default function AddClass({
    open,
    onClose,
    onSubmit,
    classItem = null,
}: AddClassProps) {
    const form = useForm<IClassConfigurationForm>({
        resolver: zodResolver(classConfigurationSchema),
        defaultValues: {
            className: "",
            sl: "",
            isActive: true,
        },
        mode: "onBlur",
    });

    const { handleSubmit, reset } = form;
    const isEdit = Boolean(classItem);

    React.useEffect(() => {
        if (!open) return;

        reset({
            className: classItem?.className ?? "",
            sl: classItem ? String(classItem.sl) : "",
            isActive: classItem?.isActive ?? true,
        });
    }, [open, classItem, reset]);

    const handleCancel = () => {
        reset({
            className: "",
            sl: "",
            isActive: true,
        });
        onClose();
    };

    const handleFormSubmit = (values: IClassConfigurationForm) => {
        onSubmit(
            {
                className: values.className.trim(),
                sl: values.sl.trim(),
                isActive: values.isActive,
            },
            classItem?.id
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
                    aria-labelledby="class-modal-title"
                    className="modal-content modal-content-open border-border bg-card flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border shadow-2xl"
                    onMouseDown={(event) => event.stopPropagation()}
                >
                    {/* Header */}
                    <div className="border-border flex items-center justify-between border-b px-5 py-4 sm:px-6">
                        <div className="flex items-center gap-3">
                            <div className="bg-primary/10 text-primary flex size-11 items-center justify-center rounded-xl">
                                <BookOpen className="size-5" />
                            </div>

                            <div>
                                <h2
                                    id="class-modal-title"
                                    className="text-foreground text-xl font-bold tracking-tight"
                                >
                                    {isEdit
                                        ? "Edit Class"
                                        : "Create Class"}
                                </h2>

                                <p className="text-muted mt-0.5 text-sm">
                                    {isEdit
                                        ? "Update class configuration."
                                        : "Add a new class to your school."}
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
                            <FormField<IClassConfigurationForm>
                                name="className"
                                label="Class Name"
                                required
                                autoComplete="off"
                            />

                            <FormField<IClassConfigurationForm>
                                name="sl"
                                label="Serial Number"
                                type="number"
                                required
                            />

                            <FormCheckbox<IClassConfigurationForm>
                                name="isActive"
                                label="Active Class"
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
                                {isEdit ? "Update Class" : "Create Class"}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </FormProvider>
    );
}