
"use client";

import * as React from "react";
import { ReceiptText, X } from "lucide-react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/common/buttons";
import { FormField, FormCheckbox, FormSelect } from "@/components/form";
import { ILedgerSetupForm, ledgerSetupSchema } from "./ledger-setup.schema";
import { ILedgerSetup } from "./ledger-setup.types";
import { getLedgerDefaultValues } from "./ledger-setup.constants";
import { ledgerTypeOptions } from "@/features/students/student.constants";


interface AddLedgerProps {
    open: boolean;
    onClose: () => void;
    onSubmit: (
        data: ILedgerSetupForm,
        id?: string
    ) => void;
    ledgerItem?: ILedgerSetup | null;
    isLoading?: boolean;

}

export default function AddLedger({
    open,
    onClose,
    onSubmit,
    ledgerItem = null,
    isLoading = false,

}: AddLedgerProps) {
    const form = useForm<ILedgerSetupForm>({
        resolver: zodResolver(ledgerSetupSchema),
        defaultValues: getLedgerDefaultValues(),
        mode: "onBlur",
    });

    const { handleSubmit, reset } = form;

    const isEdit = Boolean(ledgerItem);

    React.useEffect(() => {
        if (!open) return;

        reset(getLedgerDefaultValues(ledgerItem));
    }, [open, ledgerItem, reset]);

    const handleCancel = () => {
        reset(getLedgerDefaultValues());
        onClose();
    };

    const handleFormSubmit = (
        values: ILedgerSetupForm
    ) => {
        onSubmit(values, ledgerItem?.id);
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
                    aria-labelledby="ledger-modal-title"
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
                                    id="ledger-modal-title"
                                    className="text-foreground text-xl font-bold tracking-tight"
                                >
                                    {isEdit
                                        ? "Edit Fee Sub Head"
                                        : "Create Fee Sub Head"}
                                </h2>

                                <p className="text-muted mt-0.5 text-sm">
                                    {isEdit
                                        ? "Update ledger information."
                                        : "Add a new ledger to your school."}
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
                            <FormField<ILedgerSetupForm>
                                name="sl"
                                label="Serial Number"
                                type="number"
                                required
                            />

                            <FormField<ILedgerSetupForm>
                                name="ledgerName"
                                label="Fee Sub Head Name"
                                placeholder="Enter ledger name"
                                required
                                autoComplete="off"
                            />
                            <FormSelect<ILedgerSetupForm>
                                name="ledgerType"
                                label="Ledger Type"
                                options={ledgerTypeOptions}
                                placeholder="Select ledger type"
                                required
                            />

                            <FormCheckbox<ILedgerSetupForm>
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
                                    : isEdit ? "Update Ledger" : "Create Ledger"}
                            </Button>

                        </div>
                    </form>
                </div>
            </div>
        </FormProvider>
    );
}
