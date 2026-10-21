"use client";

import * as React from "react";
import { CalendarDays, X } from "lucide-react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/common/buttons";
import { FormField, FormCheckbox } from "@/components/form";

import type {
    IYearConfiguration,
    IYearConfigurationForm,
} from "./year-configuration.types";

import { yearConfigurationSchema } from "./year-configuration.schema";

interface AddYearProps {
    open: boolean;
    onClose: () => void;
    onSubmit: (data: IYearConfigurationForm, id?: string) => void;
    yearItem?: IYearConfiguration | null;
}

export default function AddYear({
    open,
    onClose,
    onSubmit,
    yearItem = null,
}: AddYearProps) {
    const form = useForm<IYearConfigurationForm>({
        resolver: zodResolver(yearConfigurationSchema),
        defaultValues: {
            yearName: "",
            sl: "",
            isActive: true,
        },
        mode: "onBlur",
    });

    const { handleSubmit, reset } = form;
    const isEdit = Boolean(yearItem);

    React.useEffect(() => {
        if (!open) return;

        reset({
            yearName: yearItem?.yearName ?? "",
            sl: yearItem ? String(yearItem.sl) : "",
            isActive: yearItem?.isActive ?? true,
        });
    }, [open, yearItem, reset]);

    const handleCancel = () => {
        reset({
            yearName: "",
            sl: "",
            isActive: true,
        });
        onClose();
    };

    const handleFormSubmit = (values: IYearConfigurationForm) => {
        onSubmit(
            {
                yearName: values.yearName.trim(),
                sl: values.sl.trim(),
                isActive: values.isActive,
            },
            yearItem?.id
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
                    aria-labelledby="year-modal-title"
                    className="modal-content modal-content-open border-border bg-card flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border shadow-2xl"
                    onMouseDown={(event) => event.stopPropagation()}
                >
                    <div className="border-border flex items-center justify-between border-b px-5 py-4 sm:px-6">
                        <div className="flex items-center gap-3">
                            <div className="bg-primary/10 text-primary flex size-11 items-center justify-center rounded-xl">
                                <CalendarDays className="size-5" />
                            </div>

                            <div>
                                <h2
                                    id="year-modal-title"
                                    className="text-foreground text-xl font-bold tracking-tight"
                                >
                                    {isEdit ? "Edit Year" : "Create Year"}
                                </h2>

                                <p className="text-muted mt-0.5 text-sm">
                                    {isEdit
                                        ? "Update academic year configuration."
                                        : "Add a new academic year to your school."}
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
                            <FormField<IYearConfigurationForm>
                                name="sl"
                                label="Serial Number"
                                type="number"
                                required
                            />

                            <FormField<IYearConfigurationForm>
                                name="yearName"
                                label="Academic Year"
                                required
                                autoComplete="off"
                                inputMode="numeric"
                                maxLength={4}
                            />

                            <FormCheckbox<IYearConfigurationForm>
                                name="isActive"
                                label="Active Academic Year"
                            />
                        </div>

                        <div className="border-border bg-muted-background/30 flex flex-col-reverse gap-3 border-t p-5 sm:flex-row sm:justify-end sm:p-6">
                            <Button type="cancel" size="md" onClick={handleCancel}>
                                Cancel
                            </Button>

                            <Button type="submit" size="md">
                                {isEdit ? "Update Year" : "Create Year"}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </FormProvider>
    );
}