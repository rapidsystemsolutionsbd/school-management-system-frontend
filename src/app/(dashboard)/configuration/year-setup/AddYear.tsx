"use client";

import * as React from "react";
import { CalendarDays, X } from "lucide-react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/common/buttons";
import { FormField, FormCheckbox } from "@/components/form";

import type {
    IYearSetup,
    IYearSetupForm,
} from "./year-setup.types";

import { yearSetupSchema } from "./year-setup.schema";
import { getYearDefaultValues } from "./year-setup.constants";

interface AddYearProps {
    open: boolean;
    onClose: () => void;
    onSubmit: (data: IYearSetupForm, id?: string) => void;
    yearItem?: IYearSetup | null;
    isLoading?: boolean;
}

export default function AddYear({
    open,
    onClose,
    onSubmit,
    yearItem = null,
    isLoading = false,
}: AddYearProps) {
    const form = useForm<IYearSetupForm>({
        resolver: zodResolver(yearSetupSchema),
        defaultValues: getYearDefaultValues(),
        mode: "onBlur",
    });

    const { handleSubmit, reset } = form;
    const isEdit = Boolean(yearItem);

    React.useEffect(() => {
        if (!open) return;

        reset(getYearDefaultValues(yearItem));
    }, [open, yearItem, reset]);

    const handleCancel = () => {
        reset(getYearDefaultValues());
        onClose();
    };

    const handleFormSubmit = (values: IYearSetupForm) => {
        onSubmit(values, yearItem?.id);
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
                                        ? "Update academic year Setup."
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
                            <FormField<IYearSetupForm>
                                name="sl"
                                label="Serial Number"
                                type="number"
                                required
                            />

                            <FormField<IYearSetupForm>
                                name="yearName"
                                label="Academic Year"
                                required
                                autoComplete="off"
                                inputMode="numeric"
                                maxLength={4}
                            />

                            <FormCheckbox<IYearSetupForm>
                                name="isActive"
                                label="Active Academic Year"
                            />
                        </div>

                        <div className="border-border bg-muted-background/30 flex flex-col-reverse gap-3 border-t p-5 sm:flex-row sm:justify-end sm:p-6">
                            <Button type="cancel" size="md" onClick={handleCancel}>
                                Cancel
                            </Button>

                            <Button type="submit" size="md" disabled={isLoading}>
                                {isLoading
                                    ? isEdit
                                        ? "Updating..."
                                        : "Creating..."
                                    : isEdit
                                        ? "Update Year"
                                        : "Create Year"}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </FormProvider>
    );
}