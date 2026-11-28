
"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Clock3, X } from "lucide-react";

import { Button } from "@/components/common/buttons";
import { Form, FormField, FormSelect } from "@/components/form";
import GroupCheckboxDropdown from "@/components/form/GroupCheckboxDropdown";

import {
    periodConfigurationSchema,
    type IPeriodConfigurationForm,
} from "./period.schema";

import { periodOptions } from "./period.constants";
import { useSetupOptions } from "@/hooks/useSetupOptions";

interface IPeriodConfiguration extends IPeriodConfigurationForm {
    id: string;
    createdAt: string;
}

interface AddPeriodProps {
    open: boolean;
    initialData: IPeriodConfiguration | null;
    onClose: () => void;
    onSubmit: (data: IPeriodConfigurationForm) => void;
}

const EMPTY_VALUES: IPeriodConfigurationForm = {
    period: "",
    startTime: "",
    endTime: "",
    sectionIds: [],
};

export default function AddPeriod({
    open,
    initialData,
    onClose,
    onSubmit,
}: AddPeriodProps) {
    const form = useForm<IPeriodConfigurationForm>({
        resolver: zodResolver(periodConfigurationSchema),
        mode: "onBlur",
        defaultValues: EMPTY_VALUES,
    });
    const { sections } = useSetupOptions()
    useEffect(() => {
        if (!open) return;

        form.reset(
            initialData
                ? {
                    period: initialData.period,
                    startTime: initialData.startTime,
                    endTime: initialData.endTime,
                    sectionIds: initialData.sectionIds,
                }
                : EMPTY_VALUES
        );
    }, [open, initialData, form]);

    if (!open) return null;

    const handleSubmit = (data: IPeriodConfigurationForm) => {
        onSubmit(data);
    };

    return (
        <div
            className="modal-overlay modal-overlay-open"
            onMouseDown={onClose}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="period-modal-title"
                className="modal-content modal-content-open flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
                onMouseDown={(event) => event.stopPropagation()}
            >
                {/* Modal Header */}
                <div className="flex items-center justify-between border-b border-border px-5 py-4 sm:px-6">
                    <div className="flex items-center gap-3">
                        <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <Clock3 className="size-5" />
                        </div>

                        <div>
                            <h2
                                id="period-modal-title"
                                className="text-xl font-bold text-foreground"
                            >
                                {initialData ? "Edit Period" : "Add Period"}
                            </h2>

                            <p className="mt-0.5 text-sm text-muted">
                                Configure period timings and assign sections.
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close modal"
                        className="flex size-9 items-center justify-center rounded-lg text-muted transition-colors hover:bg-muted-background hover:text-foreground"
                    >
                        <X className="size-5" />
                    </button>
                </div>

                {/* Form */}
                <Form form={form} onSubmit={handleSubmit}>
                    <div className="min-h-0 flex-1 overflow-visible p-5 sm:p-6">
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                            <FormSelect<IPeriodConfigurationForm>
                                name="period"
                                label="Period"
                                placeholder="Select period"
                                options={periodOptions}
                                required
                            />

                            <GroupCheckboxDropdown<IPeriodConfigurationForm>
                                activeOptions={sections}
                                title="Section"
                                name="sectionIds"
                            />

                            <FormField<IPeriodConfigurationForm>
                                name="startTime"
                                label="Start Time"
                                type="time"
                                required
                            />

                            <FormField<IPeriodConfigurationForm>
                                name="endTime"
                                label="End Time"
                                type="time"
                                required
                            />
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="flex flex-col-reverse gap-3 border-t border-border bg-muted-background/30 p-5 sm:flex-row sm:justify-end sm:p-6 mt-10">
                        <Button
                            type="cancel"
                            size="md"
                            onClick={onClose}
                        >
                            Cancel
                        </Button>

                        <Button type="submit" size="md">
                            {initialData ? "Update Period" : "Save Period"}
                        </Button>
                    </div>
                </Form>
            </div>
        </div>
    );
}
