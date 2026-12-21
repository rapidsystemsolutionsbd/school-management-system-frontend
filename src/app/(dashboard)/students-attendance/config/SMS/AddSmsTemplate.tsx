"use client";

import { useEffect } from "react";
import { useForm, useFormContext } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MessageSquareText, X } from "lucide-react";
import { Button } from "@/components/common/buttons";
import { Form, FormField, FormSelect } from "@/components/form";
import type { ISmsTemplate, ISmsTemplateForm, } from "./smsTemplate.types";
import { smsTemplateSchema } from "./smsTemplate.schema";
import { EMPTY_VALUES, smsTemplateTypeOptions } from "./smsTemplate.constants";

interface AddSmsTemplateProps {
    open: boolean;
    initialData: ISmsTemplate | null;
    onClose: () => void;
    onSubmit: (data: ISmsTemplateForm) => void;
    isLoading?: boolean
}

export default function AddSmsTemplate({
    open,
    initialData,
    onClose,
    onSubmit,
    isLoading = false
}: AddSmsTemplateProps) {
    const form = useForm<ISmsTemplateForm>({
        resolver: zodResolver(smsTemplateSchema),
        mode: "onBlur",
        defaultValues: EMPTY_VALUES,
    });

    useEffect(() => {
        if (!open) return;

        form.reset(
            initialData
                ? {
                    title: initialData.title,
                    type: initialData.type,
                    body: initialData.body,
                }
                : EMPTY_VALUES
        );
    }, [open, initialData, form]);

    if (!open) return null;

    return (
        <div
            className="modal-overlay modal-overlay-open"
            onMouseDown={onClose}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="sms-template-modal-title"
                className="modal-content modal-content-open flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
                onMouseDown={(event) => event.stopPropagation()}
            >
                {/* Header */}
                <div className="flex shrink-0 items-center justify-between border-b border-border px-5 py-4 sm:px-6">
                    <div className="flex items-center gap-3">
                        <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <MessageSquareText className="size-5" />
                        </div>

                        <div>
                            <h2
                                id="sms-template-modal-title"
                                className="text-xl font-bold text-foreground"
                            >
                                {initialData
                                    ? "Edit SMS Template"
                                    : "Add SMS Template"}
                            </h2>

                            <p className="mt-0.5 text-sm text-muted">
                                Create an SMS template for student attendance.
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
                <Form form={form} onSubmit={onSubmit}>
                    <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                            <FormField<ISmsTemplateForm>
                                name="title"
                                label="Template Title"
                                placeholder="Enter template title"
                                required
                            />

                            <FormSelect<ISmsTemplateForm>
                                name="type"
                                label="Type"
                                placeholder="Select type"
                                options={smsTemplateTypeOptions}
                                required
                            />
                        </div>

                        <TemplateBodyField />
                    </div>

                    {/* Footer */}
                    <div className="flex shrink-0 flex-col-reverse gap-3 border-t border-border bg-muted-background/30 p-5 sm:flex-row sm:justify-end sm:p-6">
                        <Button
                            type="cancel"
                            size="md"
                            onClick={onClose}
                        >
                            Cancel
                        </Button>

                        <Button type="submit" size="md" disabled={isLoading}>
                            {isLoading
                                ? initialData
                                    ? "Updating..."
                                    : "Creating..."
                                : initialData
                                    ? "Update Template"
                                    : "Create Template"}
                        </Button>
                    </div>
                </Form>
            </div>
        </div>
    );
}

/* =========================
   Template Body Field
========================= */

function TemplateBodyField() {
    const {
        register,
        watch,
        formState: { errors },
    } = useFormContext<ISmsTemplateForm>();

    const body = watch("body") ?? "";
    const error = errors.body?.message;

    return (
        <div className="space-y-2">
            <label
                htmlFor="sms-template-body"
                className="block text-sm font-medium text-foreground"
            >
                Enter Template Body
                <span className="ml-1 text-danger">*</span>
            </label>

            <textarea
                id="sms-template-body"
                {...register("body")}
                rows={6}
                maxLength={1000}
                placeholder="Write your SMS message here..."
                className={`w-full resize-y rounded-lg border bg-background px-3 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:ring-2 focus:ring-ring/20 ${error ? "border-danger" : "border-input"
                    }`}
            />

            <div className="flex items-start justify-between gap-3">
                {error ? (
                    <p className="text-xs text-danger">
                        {String(error)}
                    </p>
                ) : (
                    <p className="text-xs text-muted">
                        Write the message that will be sent to the student`s guardian.
                    </p>
                )}

                <span className="shrink-0 text-xs text-muted">
                    {body.length}/1000
                </span>
            </div>
        </div>
    );
}