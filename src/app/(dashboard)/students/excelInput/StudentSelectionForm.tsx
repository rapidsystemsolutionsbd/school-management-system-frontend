
"use client";

import { useRef, useState } from "react";
import {
    useForm,
    type Resolver,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FileSpreadsheet, Upload } from "lucide-react";

import { Button } from "@/components/common/buttons";
import {
    Form,
    FormSelect,
} from "@/components/form";

import {
    autoStudentSchema,
    customStudentSchema,
} from "./student.schema";

import {
    handleDownloadSample,
} from "./excel";
import { useSetupOptions } from "@/hooks/useSetupOptions";

import { toast } from "react-toastify";
import { getApiErrorMessage } from "@/lib/ApiErrorHandle";
import { StudentIdMode } from "../registration/student.types";
import { IAutoStudentFormValues } from "../registration/student.schema";
import { getStudentDefaultValues } from "../registration/student.constants";

interface StudentSelectionFormProps {
    mode: StudentIdMode;
}

export default function StudentSelectionForm({
    mode,
}: StudentSelectionFormProps) {
    const [excelFile, setExcelFile] = useState<File | null>(null);



    const { academicYears, groups, sections, versions, shifts, classes } = useSetupOptions()
    const isAutoMode = mode === "auto";

    const schema = isAutoMode
        ? autoStudentSchema
        : customStudentSchema;

    const form = useForm<IAutoStudentFormValues>({
        resolver: zodResolver(schema) as Resolver<IAutoStudentFormValues>,
        defaultValues: getStudentDefaultValues(),
        mode: "onBlur",
    });


    const fileInputRef = useRef<HTMLInputElement>(null);



    const handleSave = async (values: IAutoStudentFormValues) => {
        if (!excelFile) {
            toast.error("Please select an Excel file.");
            return;
        }

        const formData = new FormData();

        formData.append("file", excelFile);
        formData.append("year", values.year);
        formData.append("version", values.version);
        formData.append("shift", values.shift);
        formData.append("class", values.class);
        formData.append("section", values.section);
        formData.append("group", values.group);
        formData.append("sendSms", String(values.sendSms));

        try {
            // await createStudent(formData).unwrap();

            toast.success("Students created successfully!");
            form.reset();
            setExcelFile(null);
        } catch (error) {
            getApiErrorMessage(error);
        }
    };

    return (
        <Form form={form} onSubmit={handleSave}>
            <div className="w-full space-y-5">

                {/* Selection Filters */}
                <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                        <FormSelect<IAutoStudentFormValues>
                            name="year"
                            label="Academic Year"
                            options={academicYears}
                            required
                        />
                        <FormSelect<IAutoStudentFormValues>
                            name="version"
                            label="Version"
                            options={versions}
                            required
                        />
                        <FormSelect<IAutoStudentFormValues>
                            name="shift"
                            label="Shift"
                            options={shifts}
                            required
                        />
                        <FormSelect<IAutoStudentFormValues>
                            name="class"
                            label="Class"
                            options={classes}
                            required
                        />

                        <FormSelect<IAutoStudentFormValues>
                            name="section"
                            label="Section"
                            options={sections}
                            required
                        />

                        <FormSelect<IAutoStudentFormValues>
                            name="group"
                            label="Group"
                            options={groups}
                            required
                        />

                    </div>
                </div>
                {/* Excel Import Section */}
                <div className="rounded-xl border border-border bg-card p-5 shadow-sm">

                    <div className="mb-4">
                        <h3 className="text-sm font-semibold text-foreground">
                            Student Data Import
                        </h3>
                        <p className="mt-1 text-xs text-muted-foreground">
                            Download the sample template or upload an Excel file to
                            automatically populate student information.
                        </p>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row">

                        <Button
                            type="search"
                            size="sm"
                            onClick={() => void handleDownloadSample(mode)}
                        >
                            <FileSpreadsheet className="mr-2 size-4" />
                            Download Sample Excel
                        </Button>

                        <Button
                            type="search"
                            size="sm"
                            onClick={() => fileInputRef.current?.click()}
                        >
                            <Upload className="mr-2 size-4" />
                            Import Excel
                        </Button>

                        <input
                            ref={fileInputRef}
                            type="file"
                            accept=".xlsx,.xls"
                            className="hidden"
                            onChange={(event) => {
                                const file = event.target.files?.[0];

                                if (file) {
                                    setExcelFile(file);
                                }

                                event.currentTarget.value = "";
                            }}
                        />
                    </div>
                </div>

                {/* Bottom Action Bar */}
                <div className="sticky bottom-0 z-10 flex flex-col-reverse gap-3 border-t border-border bg-background/95 py-4 backdrop-blur sm:flex-row sm:items-center sm:justify-between">

                    <Button
                        type="submit"
                        disabled={form.formState.isSubmitting}
                    >
                        {form.formState.isSubmitting
                            ? "Saving Students..."
                            : "Save Students"}
                    </Button>
                </div>
            </div>
        </Form>
    );
}
