
"use client";

import { useRef } from "react";
import {
    useFieldArray,
    useForm,
    type Resolver,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FileSpreadsheet, Plus, Trash2, Upload } from "lucide-react";

import { Button } from "@/components/common/buttons";
import {
    Form,
    FormCheckbox,
    FormField,
    FormSelect,
} from "@/components/form";

import {
    getAutoStudentDefaultValues,
    getAutoStudentRowDefaultValues,
    getStudentDefaultValues,
    getStudentRowDefaultValues,
} from "./student.constants";

import type {
    IStudentForm,
    IStudentRowForm,
    StudentIdMode,
} from "./student.types";

import {
    autoStudentSchema,
    customStudentSchema,
} from "./student.schema";

import {
    handleDownloadSample,
    handleImportExcel,
} from "./excel";
import { genderOptions, religionOptions } from "@/features/students/student.constants";
import { useSetupOptions } from "@/hooks/useSetupOptions";
import { useCreateStudentMutation } from "@/lib/api/studentApi";
import { toast } from "react-toastify";
import { getApiErrorMessage } from "@/lib/ApiErrorHandle";

interface StudentSelectionFormProps {
    mode: StudentIdMode;
}

export default function StudentSelectionForm({
    mode,
}: StudentSelectionFormProps) {

    const [createStudent, { isLoading: isCreating }] =
        useCreateStudentMutation();

    const { academicYears, groups, sections, versions, shifts, classes } = useSetupOptions()
    const isAutoMode = mode === "auto";

    const schema = isAutoMode
        ? autoStudentSchema
        : customStudentSchema;

    const form = useForm<IStudentForm>({
        resolver: zodResolver(schema) as Resolver<IStudentForm>,
        defaultValues: isAutoMode
            ? getAutoStudentDefaultValues()
            : getStudentDefaultValues(),
        mode: "onBlur",
    });

    const {
        fields,
        append,
        remove,
        replace,
    } = useFieldArray({
        control: form.control,
        name: "students",
        keyName: "fieldKey",
    });

    const fileInputRef = useRef<HTMLInputElement>(null);
    const errors = form.formState.errors;

    const handleAddRow = () => {
        const students = form.getValues("students");
        console.log({ students })
        const maxRoll = students.reduce(
            (max, student) =>
                Math.max(max, Number(student.roll) || 0),
            0
        );

        const nextRoll = String(maxRoll + 1);

        const newStudent: IStudentRowForm = isAutoMode
            ? getAutoStudentRowDefaultValues(nextRoll)
            : getStudentRowDefaultValues(nextRoll);

        append(newStudent);
    };



    const handleSave = async (values: IStudentForm) => {
        const selectedStudents = values.students.filter(
            (student) => student.selected
        );

        if (!selectedStudents.length) {
            form.setError("students", {
                type: "manual",
                message: "Please select at least one student.",
            });
            return;
        }

        const payload = {
            year: values.year,
            section: values.section,
            group: values.group,
            sendSms: values.sendSms,
            students: selectedStudents.map((student) => {
                const { selected, studentId, ...rest } = student;

                return {
                    ...rest,
                    ...(isAutoMode ? {} : { studentId: studentId.trim() }),
                    roll: student.roll.trim(),
                    name: student.name.trim(),
                    fatherName: student.fatherName.trim(),
                    motherName: student.motherName.trim(),
                    mobile: student.mobile.trim(),
                };
            }),
        };

        try {
            // await createStudent(payload).unwrap();

            toast.success("Students created successfully!");
            form.reset();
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
                        <FormSelect<IStudentForm>
                            name="year"
                            label="Academic Year"
                            options={academicYears}
                            required
                        />
                        <FormSelect<IStudentForm>
                            name="version"
                            label="Version"
                            options={versions}
                            required
                        />
                        <FormSelect<IStudentForm>
                            name="shift"
                            label="Shift"
                            options={shifts}
                            required
                        />
                        <FormSelect<IStudentForm>
                            name="class"
                            label="Class"
                            options={classes}
                            required
                        />

                        <FormSelect<IStudentForm>
                            name="section"
                            label="Section"
                            options={sections}
                            required
                        />

                        <FormSelect<IStudentForm>
                            name="group"
                            label="Group"
                            options={groups}
                            required
                        />

                        {/* Excel Actions */}
                        <div className="flex flex-row justify-start gap-3 ">
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept=".xlsx,.xls"
                                className="hidden"
                                onChange={(event) => {
                                    void handleImportExcel({
                                        event,
                                        replace,
                                        form,
                                        mode,
                                    });

                                    event.currentTarget.value = "";
                                }}
                            />

                            <Button
                                type="search"
                                size="sm"
                                onClick={() => void handleDownloadSample(mode)}
                            >
                                <FileSpreadsheet className="mr-2 size-4" />
                                Sample Excel
                            </Button>

                            <Button
                                type="search"
                                size="sm"
                                onClick={() => fileInputRef.current?.click()}
                            >
                                <Upload className="mr-2 size-4" />
                                Import Excel & Auto Fill
                            </Button>
                        </div>
                    </div>
                </div>
                {/* Student table */}
                <div className="overflow-hidden rounded-xl border border-border bg-card">
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-362.5 border-collapse text-sm">
                            <thead className="bg-muted/50">
                                <tr className="border-b border-border text-left">
                                    <th className="w-16 px-3 py-3 text-center font-semibold text-foreground">
                                        Select
                                    </th>

                                    {[
                                        "Roll",
                                        ...(isAutoMode
                                            ? ["Student ID (Auto)"]
                                            : ["Student ID"]),
                                        "Student Name",
                                        "Gender",
                                        "Religion",
                                        "Father Name",
                                        "Mother Name",
                                        "Mobile No.",
                                    ].map((heading) => (
                                        <th
                                            key={heading}
                                            className="px-2 py-3 font-semibold text-foreground"
                                        >
                                            {heading}
                                        </th>
                                    ))}

                                    <th className="w-20 px-3 py-3 text-center font-semibold text-foreground">
                                        Action
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-border">
                                {fields.map((field, index) => (
                                    <tr
                                        key={field.fieldKey}
                                        className="transition-colors "
                                    >
                                        <td className="px-3 py-2 text-center align-top">
                                            <input
                                                type="checkbox"
                                                {...form.register(
                                                    `students.${index}.selected`
                                                )}
                                                className="mt-2 size-4 cursor-pointer accent-primary"
                                                aria-label={`Select student row ${index + 1}`}
                                            />
                                        </td>

                                        <td className="px-2 py-2 align-top">
                                            <FormField<IStudentForm>
                                                name={`students.${index}.roll`}
                                                label="Roll"
                                                required
                                                className="h-9 py-2"
                                            />
                                        </td>

                                        <td className="px-2 py-2 align-top">
                                            {isAutoMode ? (
                                                <div className="space-y-1">
                                                    <input
                                                        type="text"
                                                        value="Auto-generated"
                                                        readOnly
                                                        tabIndex={-1}
                                                        aria-label={`Student ID for row ${index + 1} will be generated automatically`}
                                                        className="h-9 w-full rounded-md border border-border bg-muted/40 px-3 text-sm text-muted-foreground outline-none"
                                                    />
                                                </div>
                                            ) : (
                                                <FormField<IStudentForm>
                                                    name={`students.${index}.studentId`}
                                                    label="Student ID"
                                                    required
                                                    className="h-9 py-2"
                                                />
                                            )}
                                        </td>

                                        <td className="px-2 py-2 align-top">
                                            <FormField<IStudentForm>
                                                name={`students.${index}.name`}
                                                label="Student Name"
                                                required
                                                className="h-9 py-2"
                                            />
                                        </td>

                                        <td className="px-2 py-2 align-top">
                                            <FormSelect<IStudentForm>
                                                name={`students.${index}.gender`}
                                                label="Gender"
                                                options={genderOptions}
                                                placeholder="Select Gender"
                                                required
                                            />
                                        </td>

                                        <td className="px-2 py-2 align-top">
                                            <FormSelect<IStudentForm>
                                                name={`students.${index}.religion`}
                                                label="Religion"
                                                options={religionOptions}
                                                placeholder="Select Religion"
                                                required
                                            />
                                        </td>

                                        <td className="px-2 py-2 align-top">
                                            <FormField<IStudentForm>
                                                name={`students.${index}.fatherName`}
                                                label="Father Name"
                                                required
                                                className="h-9 py-2"
                                            />
                                        </td>

                                        <td className="px-2 py-2 align-top">
                                            <FormField<IStudentForm>
                                                name={`students.${index}.motherName`}
                                                label="Mother Name"
                                                required
                                                className="h-9 py-2"
                                            />
                                        </td>

                                        <td className="px-2 py-2 align-top">
                                            <FormField<IStudentForm>
                                                name={`students.${index}.mobile`}
                                                label="Mobile Number"
                                                type="tel"
                                                required
                                                className="h-9 py-2"
                                            />
                                        </td>

                                        <td className="px-3 py-2 text-center align-top">
                                            <Button
                                                type="cancel"
                                                size="sm"
                                                disabled={fields.length <= 1}
                                                onClick={() => remove(index)}
                                                aria-label={`Delete student row ${index + 1}`}
                                            >
                                                <Trash2 className="size-4" />
                                            </Button>
                                        </td>
                                    </tr>
                                ))}

                                {fields.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={10}
                                            className="px-4 py-10 text-center text-muted-foreground"
                                        >
                                            No student rows available.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {errors.students?.message && (
                        <p className="border-t border-border px-4 py-3 text-sm text-danger">
                            {errors.students.message}
                        </p>
                    )}

                    <div className="flex items-center justify-between border-t border-border bg-muted/30 px-4 py-3">
                        <p className="text-sm text-muted-foreground">
                            Total rows: {fields.length}
                        </p>

                        <Button
                            type="search"
                            size="sm"
                            onClick={handleAddRow}
                        >
                            <Plus className="mr-1 size-4" />
                            Add Row
                        </Button>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
                    <FormCheckbox<IStudentForm>
                        name="sendSms"
                        label="Send SMS"
                    />

                    <Button
                        type="submit"
                        disabled={form.formState.isSubmitting}
                    >
                        {form.formState.isSubmitting
                            ? "Saving..."
                            : "Save"}
                    </Button>
                </div>
            </div>
        </Form>
    );
}
