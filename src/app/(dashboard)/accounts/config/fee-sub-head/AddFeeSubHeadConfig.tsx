
"use client";

import * as React from "react";
import { ReceiptText, X } from "lucide-react";
import {
    FormProvider,
    useForm,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/common/buttons";
import { FormCheckbox, FormSelect, } from "@/components/form";
import { feeSubHeadConfigSchema, IFeeSubHeadConfigForm } from "./fee-sub-head.schema";
import { getFeeSubHeadConfigDefaultValues } from "./fee-sub-head.constants";
import { IFeeSubHeadConfig } from "./fee-sub-head.types";
import { useSetupOptions } from "@/hooks/useSetupOptions";
import GroupCheckboxDropdown from "@/components/form/GroupCheckboxDropdown";



interface AddFeeSubHeadConfigProps {
    open: boolean;
    onClose: () => void;
    onSubmit: (
        data: IFeeSubHeadConfigForm,
        id?: string
    ) => void;
    feeSubHeadItem?: IFeeSubHeadConfig | null;
    isLoading?: boolean;

}

export default function AddFeeSubHeadConfig({
    open,
    onClose,
    onSubmit,
    feeSubHeadItem = null,
    isLoading = false,

}: AddFeeSubHeadConfigProps) {
    const form = useForm<IFeeSubHeadConfigForm>({
        resolver: zodResolver(feeSubHeadConfigSchema),
        defaultValues: getFeeSubHeadConfigDefaultValues(),
        mode: "onBlur",
    });

    const { feeSubHeadOptions, feeHeadOptions } = useSetupOptions()
    const { handleSubmit, reset, } = form;

    const isEdit = Boolean(feeSubHeadItem);


    React.useEffect(() => {
        if (!open) return;

        reset(
            getFeeSubHeadConfigDefaultValues(feeSubHeadItem)
        );
    }, [open, feeSubHeadItem, reset]);

    const handleCancel = () => {
        reset(getFeeSubHeadConfigDefaultValues());
        onClose();
    };

    const handleFormSubmit = (
        values: IFeeSubHeadConfigForm
    ) => {
        console.log({ feeSubHeadItem })
        onSubmit(values, feeSubHeadItem?.feeHead);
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
                    aria-labelledby="fee-sub-head-config-title"
                    className="modal-content modal-content-open border-border bg-card flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border shadow-2xl"
                    onMouseDown={(event) =>
                        event.stopPropagation()
                    }
                >
                    {/* Header */}
                    <div className="border-border flex items-center justify-between border-b px-5 py-4 sm:px-6">
                        <div className="flex items-center gap-3">
                            <div className="bg-primary/10 text-primary flex size-11 items-center justify-center rounded-xl">
                                <ReceiptText className="size-5" />
                            </div>

                            <div>
                                <h2
                                    id="fee-sub-head-config-title"
                                    className="text-foreground text-xl font-bold tracking-tight"
                                >
                                    {isEdit
                                        ? "Edit Fee Sub Head Configuration"
                                        : "Create Fee Sub Head Configuration"}
                                </h2>

                                <p className="text-muted mt-0.5 text-sm">
                                    Select a fee head and configure its
                                    associated fee sub heads.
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
                        <div className="min-h-96 flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">
                            {/* Fee Head */}
                            <FormSelect<IFeeSubHeadConfigForm>
                                name="feeHead"
                                label="Fee Head"
                                placeholder="Select fee head"
                                required
                                options={feeHeadOptions}
                            />

                            {/* Fee Sub Head */}
                            <GroupCheckboxDropdown<IFeeSubHeadConfigForm>
                                title="Fee Sub Head"
                                name="feeSubHead"
                                placeholder="Select Fee Sub Heads"
                                activeOptions={feeSubHeadOptions}
                            />
                            {/* 
                                   <GroupCheckboxDropdown<IFeeSubHeadRemoveForm>
                                                    name="feeSubHead"
                                                    title="Fee Sub Head"
                                                    activeOptions={feeSubHeadOptions}
                                                    placeholder="Select Fee Sub Heads"
                                                /> */}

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
                                    : isEdit ? "Update Configuration" : "Create Configuration"}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </FormProvider>
    );
}
