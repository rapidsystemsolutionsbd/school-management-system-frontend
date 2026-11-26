"use client";

import * as React from "react";
import { Layers3, X } from "lucide-react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/common/buttons";
import { FormField, FormCheckbox } from "@/components/form";

import type {
    IGroupSetup,
    IGroupSetupForm,
} from "./group-setup.types";

import { groupSetupSchema } from "./group-setup.schema";
import { getGroupDefaultValues } from "./group-setup.constants";

interface AddGroupProps {
    open: boolean;
    onClose: () => void;
    onSubmit: (data: IGroupSetupForm, id?: string) => void;
    groupItem?: IGroupSetup | null;
    isLoading: boolean;
}

export default function AddGroup({
    open,
    onClose,
    onSubmit,
    groupItem = null,
    isLoading = false,
}: AddGroupProps) {
    const form = useForm<IGroupSetupForm>({
        resolver: zodResolver(groupSetupSchema),
        defaultValues: getGroupDefaultValues(),
        mode: "onBlur",
    });
    const { handleSubmit, reset } = form;
    const isEdit = Boolean(groupItem);

    React.useEffect(() => {
        if (!open) return;

        reset(getGroupDefaultValues(groupItem));
    }, [open, groupItem, reset]);

    const handleCancel = () => {
        reset(getGroupDefaultValues());
        onClose();
    };
    const handleFormSubmit = (values: IGroupSetupForm) => {
        onSubmit(
            {
                groupName: values.groupName.trim(),
                sl: values.sl.trim(),
                isActive: values.isActive,
            },
            groupItem?.id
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
                    aria-labelledby="group-modal-title"
                    className="modal-content modal-content-open border-border bg-card flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border shadow-2xl"
                    onMouseDown={(event) => event.stopPropagation()}
                >
                    {/* Header */}
                    <div className="border-border flex items-center justify-between border-b px-5 py-4 sm:px-6">
                        <div className="flex items-center gap-3">
                            <div className="bg-primary/10 text-primary flex size-11 items-center justify-center rounded-xl">
                                <Layers3 className="size-5" />
                            </div>

                            <div>
                                <h2
                                    id="group-modal-title"
                                    className="text-foreground text-xl font-bold tracking-tight"
                                >
                                    {isEdit ? "Edit Group" : "Create Group"}
                                </h2>

                                <p className="text-muted mt-0.5 text-sm">
                                    {isEdit
                                        ? "Update academic group Setup."
                                        : "Add a new academic group to your school."}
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
                            <FormField<IGroupSetupForm>
                                name="sl"
                                label="Serial Number"
                                type="number"
                                required
                            />

                            <FormField<IGroupSetupForm>
                                name="groupName"
                                label="Group Name"
                                required
                                autoComplete="off"
                            />

                            <FormCheckbox<IGroupSetupForm>
                                name="isActive"
                                label="Active Group"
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
                                    : isEdit ? "Update Group" : "Create Group"}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </FormProvider>
    );
}