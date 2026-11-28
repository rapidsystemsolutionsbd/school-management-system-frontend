
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { CalendarDays, GraduationCap, } from "lucide-react";
import { toast } from "react-toastify";

import { Button } from "@/components/common/buttons";
import { Form, FormField, FormSelect } from "@/components/form";
import { useSetupOptions } from "@/hooks/useSetupOptions";

const admissionSchema = z
    .object({
        academicYearId: z.string().min(1, "Academic year is required."),
        formStartDate: z.string().min(1, "Form start date is required."),
        formEndDate: z.string().min(1, "Form end date is required."),
        formFee: z
            .string()
            .min(1, "Form fee is required.")
            .refine((value) => !isNaN(Number(value)) && Number(value) >= 0, {
                message: "Please enter a valid form fee.",
            }),
    })
    .refine(
        (data) => {
            if (!data.formStartDate || !data.formEndDate) return true;
            return data.formEndDate >= data.formStartDate;
        },
        {
            message: "Form end date cannot be before the start date.",
            path: ["formEndDate"],
        }
    );

type AdmissionFormValues = z.infer<typeof admissionSchema>;

export default function AdmissionConfigurationPage() {
    const { academicYears, isLoading } = useSetupOptions();
    console.log(academicYears)
    const form = useForm<AdmissionFormValues>({
        resolver: zodResolver(admissionSchema),
        defaultValues: {
            academicYearId: "",
            formStartDate: "",
            formEndDate: "",
            formFee: "",
        },
        mode: "onBlur",
    });

    const formStartDate = form.watch("formStartDate");

    const handleSubmit = async (values: AdmissionFormValues) => {
        try {
            const payload = {
                ...values,
                formFee: Number(values.formFee),
            };

            console.log("Admission Configuration:", payload);

            // TODO: Connect your admission configuration API.

            toast.success("Admission configuration saved successfully.");
        } catch {
            toast.error("Unable to save admission configuration.");
        }
    };

    return (
        <div className="mx-auto max-w-5xl space-y-6">
            {/* Header */}
            <div className="flex items-center gap-3">
                <div className="bg-primary/10 text-primary flex size-12 items-center justify-center rounded-xl">
                    <GraduationCap className="size-6" />
                </div>

                <div>
                    <h1 className="text-foreground text-2xl font-bold tracking-tight">
                        Admission Configuration
                    </h1>
                    <p className="text-muted mt-1 text-sm">
                        Configure admission application dates and fees for the academic year.
                    </p>
                </div>
            </div>

            {/* Form Card */}
            <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
                <div className="flex items-center gap-3 border-b border-border px-6 py-5">
                    <CalendarDays className="text-primary size-5" />
                    <div>
                        <h2 className="text-foreground font-semibold">
                            Admission Settings
                        </h2>
                        <p className="text-muted text-xs mt-1">
                            Set the application period and admission form fee.
                        </p>
                    </div>
                </div>

                <div className="p-6">
                    <Form
                        form={form}
                        onSubmit={handleSubmit}
                    >
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                            {/* Academic Year */}
                            <FormSelect<AdmissionFormValues>
                                name="academicYearId"
                                label="Academic Year"
                                placeholder="Select academic year"
                                options={academicYears}
                                required
                                disabled={isLoading}
                            />

                            {/* Form Fee */}
                            <FormField<AdmissionFormValues>
                                name="formFee"
                                label="Application Form Fee"
                                placeholder="Enter form fee"
                                type="number"
                                required
                            />

                            {/* Start Date */}
                            <FormField<AdmissionFormValues>
                                name="formStartDate"
                                label="Form Start Date"
                                type="date"
                                required
                            />

                            {/* End Date */}
                            <FormField<AdmissionFormValues>
                                name="formEndDate"
                                label="Form End Date"
                                type="date"
                                required
                                min={formStartDate || undefined}
                                disabled={!formStartDate}
                            />
                        </div>

                        {/* Date Info */}
                        {!formStartDate && (
                            <p className="text-muted mt-3 text-xs">
                                Please select the form start date before selecting the end date.
                            </p>
                        )}

                        {/* Footer */}
                        <div className="mt-8 flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:justify-end">
                            <Button
                                type="reset"
                                onClick={() => form.reset()}
                            >
                                Reset
                            </Button>

                            <Button
                                type="submit"
                                size="md"
                            >
                                Save Configuration
                            </Button>
                        </div>
                    </Form>
                </div>
            </div>
        </div>
    );
}
