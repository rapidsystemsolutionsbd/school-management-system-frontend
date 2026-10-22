"use client";

import { useState } from "react";
import { useFieldArray, useForm, useWatch, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Search } from "lucide-react";

import { Button } from "@/components/common/buttons";
import { Form, FormField, FormSelect } from "@/components/form";

import type {
    IStudentForm,
    IStudentRowForm,
} from "../registration/student.types";

import {
    getStudentDefaultValues,
    studentGenderOptions,
    studentGroupOptions,
    studentReligionOptions,
    studentSectionOptions,
    studentYearOptions,
} from "../registration/student.constants";

import { studentSchema } from "../registration/student.schema";

interface IStudentRecord extends IStudentRowForm {
    id: string;
}


const demoStudents: IStudentRecord[] = [
    {
        id: "student-001",
        selected: false,
        roll: "1",
        studentId: "2026-001",
        name: "Rahim Ahmed",
        gender: "male",
        religion: "islam",
        fatherName: "Karim Ahmed",
        motherName: "Fatema Begum",
        mobile: "01712345678",
    },
    {
        id: "student-002",
        selected: false,
        roll: "2",
        studentId: "2026-002",
        name: "Nusrat Jahan",
        gender: "female",
        religion: "islam",
        fatherName: "Abdul Hakim",
        motherName: "Salma Begum",
        mobile: "01812345678",
    },
    {
        id: "student-003",
        selected: false,
        roll: "3",
        studentId: "2026-003",
        name: "Sabbir Hossain",
        gender: "male",
        religion: "islam",
        fatherName: "Jamal Hossain",
        motherName: "Rokeya Begum",
        mobile: "01912345678",
    },
    {
        id: "student-004",
        selected: false,
        roll: "4",
        studentId: "2026-004",
        name: "Priya Akter",
        gender: "female",
        religion: "hinduism",
        fatherName: "Bimal Chandra",
        motherName: "Mita Rani",
        mobile: "01612345678",
    },
];

export default function StudentUpdateForm() {
    const [students, setStudents] = useState<IStudentRecord[]>([]);
    const [hasSearched, setHasSearched] = useState(false);
    const [isSearching, setIsSearching] = useState(false);

    const form = useForm<IStudentForm>({
        resolver: zodResolver(studentSchema) as Resolver<IStudentForm>,
        defaultValues: getStudentDefaultValues(),
        mode: "onBlur",
    });

    const { fields, replace } = useFieldArray({
        control: form.control,
        name: "students",
        keyName: "fieldKey",
    });

    const studentRows = useWatch({
        control: form.control,
        name: "students",
    });
    const selectedCount = studentRows?.filter((student) => student?.selected).length ?? 0;
    const { errors } = form.formState;

    const handleSearch = async () => {
        const valid = await form.trigger(["year", "section", "group"]);

        if (!valid) return;

        setIsSearching(true);
        setHasSearched(false);

        try {
            // Demo data. Replace with your RTK Query request.
            const response = demoStudents.map((student) => ({
                selected: false,
                roll: student.roll,
                studentId: student.studentId,
                name: student.name,
                gender: student.gender,
                religion: student.religion,
                fatherName: student.fatherName,
                motherName: student.motherName,
                mobile: student.mobile,
            }));

            setStudents(demoStudents.map((student) => ({
                ...student,
                selected: false,
            })));

            replace(response);
            setHasSearched(true);
            form.clearErrors("root.selection");
        } catch (error) {
            console.error("Failed to load students:", error);
            setStudents([]);
            replace([]);
            setHasSearched(false);
        } finally {
            setIsSearching(false);
        }
    };
    {
        fields.map((field, index) => {
            const isEditable = form.watch(`students.${index}.selected`);

            return (
                <tr key={field.fieldKey}>
                    <td className="px-3 py-2 text-center">
                        <input
                            type="checkbox"
                            {...form.register(`students.${index}.selected`)}
                            className="size-4 cursor-pointer accent-primary"
                            aria-label={`Select student row ${index + 1}`}
                        />
                    </td>

                    <td className="px-2 py-2">
                        <FormField<IStudentForm>
                            name={`students.${index}.roll`}
                            label="Roll"
                            required
                            readOnly={!isEditable}
                            className="h-9 py-2"
                        />
                    </td>

                    <td className="px-2 py-2">
                        <FormField<IStudentForm>
                            name={`students.${index}.name`}
                            label="Student Name"
                            required
                            readOnly={!isEditable}
                            className="h-9 py-2"
                        />
                    </td>

                    <td className="px-2 py-2">
                        <FormSelect<IStudentForm>
                            name={`students.${index}.gender`}
                            label="Gender"
                            options={studentGenderOptions}
                            placeholder="Select Gender"
                            required
                            disabled={!isEditable}
                        />
                    </td>

                    <td className="px-2 py-2">
                        <FormSelect<IStudentForm>
                            name={`students.${index}.religion`}
                            label="Religion"
                            options={studentReligionOptions}
                            placeholder="Select Religion"
                            required
                            disabled={!isEditable}
                        />
                    </td>
                </tr>
            );
        })
    }

    const allSelected =
        fields.length > 0 &&
        studentRows?.every((student) => student?.selected === true) === true;

    const handleSelectAll = (checked: boolean) => {
        fields.forEach((_, index) => {
            form.setValue(`students.${index}.selected`, checked, {
                shouldDirty: true,
            });
        });

        form.clearErrors("root.selection");
    };

    const handleSave = (values: IStudentForm) => {
        const changedStudents = values.students
            .map((student, index) => {
                const original = students[index];

                if (!student.selected || !original) {
                    return null;
                }

                const changes: Record<string, string> = {};

                const fieldsToCompare = [
                    "roll",
                    "studentId",
                    "name",
                    "gender",
                    "religion",
                    "fatherName",
                    "motherName",
                    "mobile",
                ] as const;

                fieldsToCompare.forEach((field) => {
                    if (student[field] !== original[field]) {
                        changes[field] = student[field];
                    }
                });

                // Skip students with no changed fields.
                if (Object.keys(changes).length === 0) {
                    return null;
                }

                return {
                    id: original.id,
                    ...changes,
                };
            })
            .filter((student) => student !== null);

        if (changedStudents.length === 0) {
            form.setError("root.selection", {
                type: "manual",
                message: "No changes detected in the selected students.",
            });
            return;
        }

        console.log("Update payload:", changedStudents);

        // Send changedStudents to your RTK Query mutation.
    };

    return (
        <Form form={form} onSubmit={handleSave}>
            <div className="w-full space-y-5">
                {/* Search filters */}
                <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
                    <div className="grid grid-cols-1 items-end gap-5 sm:grid-cols-2 xl:grid-cols-4">
                        <FormSelect<IStudentForm>
                            name="year"
                            label="Academic Year"
                            options={studentYearOptions}
                            required
                        />

                        <FormSelect<IStudentForm>
                            name="section"
                            label="Section"
                            options={studentSectionOptions}
                            required
                        />

                        <FormSelect<IStudentForm>
                            name="group"
                            label="Group"
                            options={studentGroupOptions}
                            required
                        />

                        <Button
                            type="search"
                            onClick={handleSearch}
                            disabled={isSearching}
                        >
                            <Search className="mr-2 size-4" />
                            {isSearching ? "Searching..." : "Search"}
                        </Button>
                    </div>
                </div>

                {/* Student results */}
                {hasSearched && (
                    <div className="overflow-hidden rounded-xl border border-border bg-card">
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-300 border-collapse text-sm">
                                <thead className="bg-muted/50">
                                    <tr className="border-b border-border text-left">
                                        <th className="w-14 px-3 py-3 text-center">
                                            <input
                                                type="checkbox"
                                                checked={allSelected}
                                                onChange={(event) => handleSelectAll(event.target.checked)}
                                                aria-label="Select all students"
                                                className="size-4 cursor-pointer accent-primary"
                                            />
                                        </th>

                                        {[
                                            "Roll",
                                            "Student ID",
                                            "Student Name",
                                            "Gender",
                                            "Religion",
                                            "Father Name",
                                            "Mother Name",
                                            "Mobile No.",
                                        ].map((heading) => (
                                            <th
                                                key={heading}
                                                className="px-3 py-3 font-semibold text-foreground"
                                            >
                                                {heading}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-border">
                                    {fields.map((field, index) => {
                                        const student = studentRows?.[index];
                                        const isEditable = Boolean(student?.selected);

                                        return (
                                            <tr key={field.fieldKey} >
                                                <td className="px-3 py-2 text-center">
                                                    <input
                                                        type="checkbox"
                                                        {...form.register(`students.${index}.selected`)}
                                                        onChange={(event) => {
                                                            form.setValue(
                                                                `students.${index}.selected`,
                                                                event.target.checked,
                                                                {
                                                                    shouldDirty: true,
                                                                },
                                                            );

                                                            form.clearErrors("root.selection");
                                                        }}
                                                        className="size-4 cursor-pointer accent-primary"
                                                        aria-label={`Select student row ${index + 1}`}
                                                    />
                                                </td>

                                                <td className="px-2 py-2">
                                                    <FormField<IStudentForm>
                                                        name={`students.${index}.roll`}
                                                        label="Roll"
                                                        required
                                                        readOnly={!isEditable}
                                                        className="h-9 py-2"
                                                    />
                                                </td>

                                                <td className="px-2 py-2">
                                                    <FormField<IStudentForm>
                                                        name={`students.${index}.studentId`}
                                                        label="Student ID"
                                                        required
                                                        readOnly={!isEditable}
                                                        className="h-9 py-2"
                                                    />
                                                </td>

                                                <td className="px-2 py-2">
                                                    <FormField<IStudentForm>
                                                        name={`students.${index}.name`}
                                                        label="Student Name"
                                                        required
                                                        readOnly={!isEditable}
                                                        className="h-9 py-2"
                                                    />
                                                </td>

                                                <td className="px-2 py-2">
                                                    <FormSelect<IStudentForm>
                                                        name={`students.${index}.gender`}
                                                        label="Gender"
                                                        options={studentGenderOptions}
                                                        placeholder="Select Gender"
                                                        required
                                                        disabled={!isEditable}
                                                    />
                                                </td>

                                                <td className="px-2 py-2">
                                                    <FormSelect<IStudentForm>
                                                        name={`students.${index}.religion`}
                                                        label="Religion"
                                                        options={studentReligionOptions}
                                                        placeholder="Select Religion"
                                                        required
                                                        disabled={!isEditable}
                                                    />
                                                </td>

                                                <td className="px-2 py-2">
                                                    <FormField<IStudentForm>
                                                        name={`students.${index}.fatherName`}
                                                        label="Father Name"
                                                        required
                                                        readOnly={!isEditable}
                                                        className="h-9 py-2"
                                                    />
                                                </td>

                                                <td className="px-2 py-2">
                                                    <FormField<IStudentForm>
                                                        name={`students.${index}.motherName`}
                                                        label="Mother Name"
                                                        required
                                                        readOnly={!isEditable}
                                                        className="h-9 py-2"
                                                    />
                                                </td>

                                                <td className="px-2 py-2">
                                                    <FormField<IStudentForm>
                                                        name={`students.${index}.mobile`}
                                                        label="Mobile No."
                                                        required
                                                        readOnly={!isEditable}
                                                        className="h-9 py-2"
                                                    />
                                                </td>
                                            </tr>
                                        );
                                    })}

                                    {fields.length === 0 && (
                                        <tr>
                                            <td
                                                colSpan={9}
                                                className="px-4 py-10 text-center text-muted"
                                            >
                                                No students found for the selected filters.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Footer */}
                        <div className="flex flex-col gap-3 border-t border-border bg-muted/30 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                            <p className="text-sm text-muted">
                                Total students: {fields.length} · Selected: {selectedCount}
                            </p>

                            <Button type="submit" disabled={selectedCount === 0}>
                                Update Selected
                            </Button>
                        </div>
                    </div>
                )}

                {errors.root?.selection?.message && (
                    <p className="text-sm text-danger">
                        {errors.root.selection.message}
                    </p>
                )}
            </div>
        </Form>
    );
}
