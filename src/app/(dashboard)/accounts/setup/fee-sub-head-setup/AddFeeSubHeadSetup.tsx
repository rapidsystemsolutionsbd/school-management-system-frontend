
"use client";

import * as React from "react";
import { ReceiptText, X } from "lucide-react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/common/buttons";
import { FormField, FormCheckbox } from "@/components/form";
import type { IFeeSubHeadSetup } from "./fee-sub-head-setup.types";
import { feeSubHeadSetupSchema, IFeeSubHeadSetupForm } from "./fee-sub-head-setup.schema";
import { getFeeSubHeadDefaultValues } from "./fee-sub-head-setup.constants";

interface AddFeeSubHeadSetupProps {
    open: boolean;
    onClose: () => void;
    onSubmit: (
        data: IFeeSubHeadSetupForm,
        id?: string
    ) => void;
    feeSubHeadItem?: IFeeSubHeadSetup | null;
    isLoading?: boolean;

}

export default function AddFeeSubHeadSetup({
    open,
    onClose,
    onSubmit,
    feeSubHeadItem = null,
    isLoading = false,
}: AddFeeSubHeadSetupProps) {
    const form = useForm<IFeeSubHeadSetupForm>({
        resolver: zodResolver(feeSubHeadSetupSchema),
        defaultValues: getFeeSubHeadDefaultValues(),
        mode: "onBlur",
    });

    const { handleSubmit, reset } = form;

    const isEdit = Boolean(feeSubHeadItem);

    React.useEffect(() => {
        if (!open) return;

        reset(getFeeSubHeadDefaultValues(feeSubHeadItem));
    }, [open, feeSubHeadItem, reset]);

    const handleCancel = () => {
        reset(getFeeSubHeadDefaultValues());
        onClose();
    };

    const handleFormSubmit = (
        values: IFeeSubHeadSetupForm
    ) => {
        onSubmit(values, feeSubHeadItem?.id);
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
                    aria-labelledby="fee-head-modal-title"
                    className="modal-content modal-content-open border-border bg-card flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border shadow-2xl"
                    onMouseDown={(event) => event.stopPropagation()}
                >
                    {/* Modal Header */}
                    <div className="border-border flex items-center justify-between border-b px-5 py-4 sm:px-6">
                        <div className="flex items-center gap-3">
                            <div className="bg-primary/10 text-primary flex size-11 items-center justify-center rounded-xl">
                                <ReceiptText className="size-5" />
                            </div>

                            <div>
                                <h2
                                    id="fee-head-modal-title"
                                    className="text-foreground text-xl font-bold tracking-tight"
                                >
                                    {isEdit
                                        ? "Edit Fee Sub Head"
                                        : "Create Fee Sub Head"}
                                </h2>

                                <p className="text-muted mt-0.5 text-sm">
                                    {isEdit
                                        ? "Update fee sub head information."
                                        : "Add a new fee sub head to your school."}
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
                            <FormField<IFeeSubHeadSetupForm>
                                name="sl"
                                label="Serial Number"
                                type="number"
                                required
                            />

                            <FormField<IFeeSubHeadSetupForm>
                                name="feeSubHeadName"
                                label="Fee Sub Head Name"
                                placeholder="Enter fee sub head name"
                                required
                                autoComplete="off"
                            />

                            <FormCheckbox<IFeeSubHeadSetupForm>
                                name="isActive"
                                label="Active Fee Sub Head"
                            />
                        </div>

                        {/* Modal Footer */}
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
                                    : isEdit ? "Update Fee Sub Head" : "Create Fee Sub Head"}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </FormProvider>
    );
}
