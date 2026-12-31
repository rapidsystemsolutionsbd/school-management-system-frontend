
"use client";

import { useRef, useState } from "react";
import { FileSpreadsheet, Upload } from "lucide-react";

import { Button } from "@/components/common/buttons";
import {
    Form,
    FormSelect,
} from "@/components/form";


import { handleDownloadSample, } from "./excel";
import { useSetupOptions } from "@/hooks/useSetupOptions";
import { toast } from "react-toastify";
import { getApiErrorMessage } from "@/lib/ApiErrorHandle";
import { StudentIdMode } from "../registration/student.types";
import { StudentExcelFormValues, studentExcelSchema } from "./student.schema";
import { useForm, useWatch, type Resolver, } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { getStudentDefaultValues } from "../registration/student.constants";
import { ICreateExcelStudentRequest } from "./student.type";
import { useCreateStudentByExcelMutation } from "@/lib/api/studentApi";

interface StudentSelectionExcelFormProps {
    mode: StudentIdMode;
}

export default function StudentSelectionExcelForm({
    mode,
}: StudentSelectionExcelFormProps) {

    const form = useForm<ICreateExcelStudentRequest>({
        resolver: zodResolver(studentExcelSchema) as Resolver<ICreateExcelStudentRequest>,
        defaultValues: getStudentDefaultValues(),
        mode: "onBlur",
    });
    const [createStudent, { isLoading: isCreating }] = useCreateStudentByExcelMutation();
    const [excelFile, setExcelFile] = useState<File | null>(null);



    const { academicYears, versions, shifts, classes, sectionConfig, groupConfig } = useSetupOptions()

    const selectedClass = useWatch({
        control: form.control,
        name: "class",
    });


    const sectionOptions = sectionConfig.filter(
        (section) => section.class === selectedClass
    );

    const groupOptions = groupConfig.filter(
        (group) => group.class === selectedClass
    );


    const isAutoMode = mode === "auto";


    const fileInputRef = useRef<HTMLInputElement>(null);



    const handleSave = async (values: StudentExcelFormValues) => {
        const formData = new FormData();

        formData.append("file", values.file);
        formData.append("year", values.year);
        formData.append("version", values.version);
        formData.append("shift", values.shift);
        formData.append("class", values.class);
        formData.append("section", values.section);
        formData.append("group", values.group);
        formData.append("sendSms", String(values.sendSms));
        formData.append("autoId", String(isAutoMode));

        try {
            await createStudent(formData).unwrap();

            toast.success("Students created successfully!");

            form.reset();
            if (fileInputRef.current) {
                fileInputRef.current.value = "";
            }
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
                        <FormSelect<ICreateExcelStudentRequest>
                            name="year"
                            label="Academic Year"
                            options={academicYears}
                            required
                        />
                        <FormSelect<ICreateExcelStudentRequest>
                            name="version"
                            label="Version"
                            options={versions}
                            required
                        />
                        <FormSelect<ICreateExcelStudentRequest>
                            name="shift"
                            label="Shift"
                            options={shifts}
                            required
                        />
                        <FormSelect<ICreateExcelStudentRequest>
                            name="class"
                            label="Class"
                            options={classes}
                            required
                        />

                        <FormSelect<ICreateExcelStudentRequest>
                            name="section"
                            label="Section"
                            options={sectionOptions}
                            required
                        />

                        <FormSelect<ICreateExcelStudentRequest>
                            name="group"
                            label="Group"
                            options={groupOptions}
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
                            type="file"
                            accept=".xlsx,.xls"
                            className="hidden"
                            ref={(element) => {
                                fileInputRef.current = element;
                            }}
                            onChange={(event) => {
                                const file = event.currentTarget.files?.[0];

                                if (file) {
                                    form.setValue("file", file, {
                                        shouldValidate: true,
                                        shouldDirty: true,
                                    });
                                }
                            }}
                        />
                    </div>
                    {excelFile && (
                        <div className="mt-3 flex items-center gap-2 rounded-lg border border-border bg-muted/30 p-3">
                            <FileSpreadsheet className="size-5 text-green-600" />

                            <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-medium">
                                    {excelFile.name}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    {(excelFile.size / 1024).toFixed(2)} KB
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => {
                                    setExcelFile(null);
                                    if (fileInputRef.current) {
                                        fileInputRef.current.value = "";
                                    }
                                }}
                                className="text-sm text-destructive hover:underline"
                            >
                                Remove
                            </button>
                        </div>
                    )}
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
