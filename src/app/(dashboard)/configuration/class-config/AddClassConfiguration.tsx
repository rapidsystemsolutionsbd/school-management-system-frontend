"use client";

import * as React from "react";
import { Layers3, X } from "lucide-react";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/common/buttons";
import {
    FormField,
    FormSelect,
    FormCheckbox,
} from "@/components/form";

import { classConfigurationSchema } from "./class-configuration.schema";

import type {
    IClassConfiguration,
    IClassConfigurationForm,
} from "./class-configuration.types";
import { getClassConfigurationDefaultValues } from "./class-configuration.constants";
import { useSetupOptions } from "@/hooks/useSetupOptions";


interface AddClassConfigurationProps {
    open: boolean;
    onClose: () => void;
    onSubmit: (
        data: IClassConfigurationForm,
        id?: string
    ) => void;
    classItem?: IClassConfiguration | null;
    isLoading: boolean
}

export default function AddClassConfiguration({
    open,
    onClose,
    onSubmit,
    classItem = null,
    isLoading = false,
}: AddClassConfigurationProps) {
    const form = useForm<IClassConfigurationForm>({
        resolver: zodResolver(classConfigurationSchema),
        defaultValues: getClassConfigurationDefaultValues(),
        mode: "onBlur",
    });

    const {
        classes,
        versions,
        shifts,
        sections
    } = useSetupOptions();

    // const selectedClass = useWatch({
    //     control: form.control,
    //     name: "classId",
    // });

    // const sectionOptions = sectionConfig.filter(
    //     (section) => section.class === selectedClass
    // );

    const { handleSubmit, reset } = form;
    const isEdit = Boolean(classItem);

    React.useEffect(() => {
        if (!open) return;

        reset(getClassConfigurationDefaultValues(classItem));
    }, [open, classItem, reset]);

    const handleCancel = () => {
        reset(getClassConfigurationDefaultValues());
        onClose();
    };

    const handleFormSubmit = (
        values: IClassConfigurationForm
    ) => {
        onSubmit(
            {
                ...values,
                roomNumber: values.roomNumber.trim(),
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
                    aria-labelledby="class-config-title"
                    className="modal-content modal-content-open border-border bg-card flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border shadow-2xl"
                    onMouseDown={(event) =>
                        event.stopPropagation()
                    }
                >
                    {/* Header */}
                    <div className="border-border flex items-center justify-between border-b px-5 py-4 sm:px-6">
                        <div className="flex items-center gap-3">
                            <div className="bg-primary/10 text-primary flex size-11 items-center justify-center rounded-xl">
                                <Layers3 className="size-5" />
                            </div>

                            <div>
                                <h2
                                    id="class-config-title"
                                    className="text-foreground text-xl font-bold tracking-tight"
                                >
                                    {isEdit
                                        ? "Edit Class Configuration"
                                        : "Create Class Configuration"}
                                </h2>

                                <p className="text-muted mt-0.5 text-sm">
                                    Configure class, version, shift,
                                    section and room.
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
                            <FormSelect<IClassConfigurationForm>
                                name="classId"
                                label="Class Name"
                                placeholder="Select a class"
                                options={classes}
                                required
                            />

                            <FormSelect<IClassConfigurationForm>
                                name="versionId"
                                label="Version Name"
                                // placeholder="Select a version"
                                options={versions}
                                required
                            />

                            <FormSelect<IClassConfigurationForm>
                                name="shiftId"
                                label="Shift Name"
                                placeholder="Select a shift"
                                options={shifts}
                                required
                            />

                            <FormSelect<IClassConfigurationForm>
                                name="sectionId"
                                label="Section Name"
                                placeholder="Select a section"
                                options={sections}
                                required
                            />

                            <FormField<IClassConfigurationForm>
                                name="roomNumber"
                                label="Room Number (Optional)"
                                type="text"
                                placeholder="e.g. 101, Room A, Lab-1"
                                autoComplete="off"
                            />

                            <FormCheckbox<IClassConfigurationForm>
                                name="isActive"
                                label="Active Configuration"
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

                            <Button type="submit" size="md" disabled={isLoading}>
                                {isLoading
                                    ? isEdit
                                        ? "Updating..."
                                        : "Creating..."
                                    : isEdit
                                        ? "Update Configuration"
                                        : "Create Configuration"}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </FormProvider>
    );
}