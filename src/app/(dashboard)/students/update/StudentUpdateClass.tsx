
"use client";

import { useState } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Pencil, X } from "lucide-react";

import { Button } from "@/components/common/buttons";
import { Form } from "@/components/form";
import { ReusableFilter } from "@/components/common/filter/ReusableFilter";

import type { IStudentForm } from "../registration/student.types";
import { getStudentDefaultValues } from "../registration/student.constants";
import { studentSchema } from "../registration/student.schema";
import { ISetupOption } from "../../configuration/class-config/class-configuration.types";
import { classOptions, groupOptions, sectionOptions, shiftOptions, versionOptions } from "@/features/students/student.constants";



interface IStudentClassUpdate {
    id: string;
    studentId: string;
    roll: string;
    name: string;
    versionId: string;
    shiftId: string;
    classId: string;
    sectionId: string;
    groupId: string;
    selected?: boolean;
}

interface IClassUpdateForm {
    versionId: string;
    shiftId: string;
    classId: string;
    sectionId: string;
    groupId: string;
}

interface IClassUpdatePayload extends IClassUpdateForm {
    studentIds: string[];
}



// Demo students with their existing class configuration.
const demoStudents: IStudentClassUpdate[] = [
    {
        id: "student-001",
        studentId: "2026-001",
        roll: "1",
        name: "Rahim Ahmed",
        versionId: "version-001",
        shiftId: "shift-001",
        classId: "class-001",
        sectionId: "section-001",
        groupId: "group-001",
    },
    {
        id: "student-002",
        studentId: "2026-002",
        roll: "2",
        name: "Nusrat Jahan",
        versionId: "version-001",
        shiftId: "shift-001",
        classId: "class-002",
        sectionId: "section-001",
        groupId: "group-001",
    },
    {
        id: "student-003",
        studentId: "2026-003",
        roll: "3",
        name: "Sabbir Hossain",
        versionId: "version-001",
        shiftId: "shift-001",
        classId: "class-001",
        sectionId: "section-002",
        groupId: "group-001",
    },
    {
        id: "student-004",
        studentId: "2026-004",
        roll: "4",
        name: "Priya Akter",
        versionId: "version-001",
        shiftId: "shift-001",
        classId: "class-001",
        sectionId: "section-001",
        groupId: "group-001",
    },
];

const initialClassUpdateValues: IClassUpdateForm = {
    versionId: "",
    shiftId: "",
    classId: "",
    sectionId: "",
    groupId: "",
};

export default function StudentUpdateClass() {
    const [students, setStudents] = useState<IStudentClassUpdate[]>([]);
    const [hasSearched, setHasSearched] = useState(false);
    const [isSearching, setIsSearching] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [classUpdateForm, setClassUpdateForm] =
        useState<IClassUpdateForm>(initialClassUpdateValues);

    const form = useForm<IStudentForm>({
        resolver: zodResolver(studentSchema) as Resolver<IStudentForm>,
        defaultValues: getStudentDefaultValues(),
        mode: "onBlur",
    });

    const selectedStudents = students.filter(
        (student) => student.selected,
    );

    const selectedCount = selectedStudents.length;

    const allSelected =
        students.length > 0 &&
        students.every((student) => student.selected);

    const getOptionName = (
        options: ISetupOption[],
        id: string,
    ) => options.find((option) => option.id === id)?.name ?? "-";

    const handleSearch = async (values: {
        year: string;
        section: string;
        group: string;
    }) => {
        setIsSearching(true);
        setHasSearched(false);

        try {
            form.setValue("year", values.year);
            form.setValue("section", values.section);
            form.setValue("group", values.group);

            // Replace this with your actual student search API.
            setStudents(
                demoStudents.map((student) => ({
                    ...student,
                    selected: false,
                })),
            );

            setHasSearched(true);
        } catch (error) {
            console.error("Failed to load students:", error);
            setStudents([]);
            setHasSearched(false);
        } finally {
            setIsSearching(false);
        }
    };

    const handleSelectStudent = (
        id: string,
        checked: boolean,
    ) => {
        setStudents((previous) =>
            previous.map((student) =>
                student.id === id
                    ? { ...student, selected: checked }
                    : student,
            ),
        );
    };

    const handleSelectAll = (checked: boolean) => {
        setStudents((previous) =>
            previous.map((student) => ({
                ...student,
                selected: checked,
            })),
        );
    };

    const handleOpenModal = () => {
        if (selectedCount === 0) return;

        // Auto-select the existing configuration from the first
        // selected student. All selected students should share
        // the same previous configuration.
        const firstStudent = selectedStudents[0];

        const sameConfiguration = selectedStudents.every(
            (student) =>
                student.versionId === firstStudent.versionId &&
                student.shiftId === firstStudent.shiftId &&
                student.classId === firstStudent.classId &&
                student.sectionId === firstStudent.sectionId &&
                student.groupId === firstStudent.groupId,
        );

        if (!sameConfiguration) {
            window.alert(
                "Please select students with the same previous class configuration.",
            );
            return;
        }

        setClassUpdateForm({
            versionId: firstStudent.versionId,
            shiftId: firstStudent.shiftId,
            classId: firstStudent.classId,
            sectionId: firstStudent.sectionId,
            groupId: firstStudent.groupId,
        });

        setIsModalOpen(true);
    };

    const handleUpdateClass = async () => {
        if (selectedCount === 0 || isSubmitting) return;

        const {
            versionId,
            shiftId,
            classId,
            sectionId,
            groupId,
        } = classUpdateForm;

        if (
            !versionId ||
            !shiftId ||
            !classId ||
            !sectionId ||
            !groupId
        ) {
            window.alert("Please select all class configuration fields.");
            return;
        }

        const payload: IClassUpdatePayload = {
            versionId,
            shiftId,
            classId,
            sectionId,
            groupId,
            studentIds: selectedStudents.map((student) => student.id),
        };

        setIsSubmitting(true);

        try {
            // TODO: Replace with your RTK Query mutation.
            console.log("Update class payload:", payload);

            // Demo-only update. Update local state after API success
            // when the RTK Query mutation is connected.
            const selectedIds = new Set(payload.studentIds);

            setStudents((previous) =>
                previous.map((student) =>
                    selectedIds.has(student.id)
                        ? {
                            ...student,
                            versionId: payload.versionId,
                            shiftId: payload.shiftId,
                            classId: payload.classId,
                            sectionId: payload.sectionId,
                            groupId: payload.groupId,
                            selected: false,
                        }
                        : student,
                ),
            );

            setIsModalOpen(false);
        } catch (error) {
            console.error("Failed to update student class:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const closeModal = () => {
        if (isSubmitting) return;
        setIsModalOpen(false);
    };

    return (
        <>
            <Form form={form} onSubmit={() => undefined}>
                <div className="w-full space-y-5">
                    <ReusableFilter
                        fields={["year", "section", "group"]}
                        onSearch={handleSearch}
                        isSearching={isSearching}
                    />

                    {hasSearched && (
                        <div className="overflow-hidden rounded-xl border border-border bg-card">
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-225 border-collapse text-sm">
                                    <thead className="bg-muted/50">
                                        <tr className="border-b border-border text-left">
                                            <th className="w-12 px-3 py-3 text-center">
                                                <input
                                                    type="checkbox"
                                                    checked={allSelected}
                                                    onChange={(event) =>
                                                        handleSelectAll(
                                                            event.target.checked,
                                                        )
                                                    }
                                                    aria-label="Select all students"
                                                    className="size-4 accent-primary"
                                                />
                                            </th>

                                            {[
                                                "Student ID",
                                                "Student Name",
                                                "Roll",
                                                "Version",
                                                "Shift",
                                                "Class",
                                                "Section",
                                                "Group",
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
                                        {students.map((student) => (
                                            <tr
                                                key={student.id}
                                                className="hover:bg-muted/20"
                                            >
                                                <td className="px-3 py-3 text-center">
                                                    <input
                                                        type="checkbox"
                                                        checked={Boolean(
                                                            student.selected,
                                                        )}
                                                        onChange={(event) =>
                                                            handleSelectStudent(
                                                                student.id,
                                                                event.target.checked,
                                                            )
                                                        }
                                                        aria-label={`Select ${student.name} `}
                                                        className="size-4 accent-primary"
                                                    />
                                                </td>

                                                <td className="px-3 py-3">
                                                    {student.studentId}
                                                </td>
                                                <td className="px-3 py-3">
                                                    {student.name}
                                                </td>
                                                <td className="px-3 py-3">
                                                    {student.roll}
                                                </td>
                                                <td className="px-3 py-3">
                                                    {getOptionName(
                                                        versionOptions,
                                                        student.versionId,
                                                    )}
                                                </td>
                                                <td className="px-3 py-3">
                                                    {getOptionName(
                                                        shiftOptions,
                                                        student.shiftId,
                                                    )}
                                                </td>
                                                <td className="px-3 py-3">
                                                    {getOptionName(
                                                        classOptions,
                                                        student.classId,
                                                    )}
                                                </td>
                                                <td className="px-3 py-3">
                                                    {getOptionName(
                                                        sectionOptions,
                                                        student.sectionId,
                                                    )}
                                                </td>
                                                <td className="px-3 py-3">
                                                    {getOptionName(
                                                        groupOptions,
                                                        student.groupId,
                                                    )}
                                                </td>
                                            </tr>
                                        ))}

                                        {students.length === 0 && (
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

                            <div className="flex flex-col gap-3 border-t border-border bg-muted/30 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                                <p className="text-sm text-muted">
                                    Total students: {students.length} · Selected:{" "}
                                    {selectedCount}
                                </p>

                                <Button
                                    type="submit"
                                    disabled={selectedCount === 0 || isSubmitting}
                                    onClick={handleOpenModal}
                                >
                                    <Pencil className="mr-2 size-4" />
                                    Update Class
                                </Button>
                            </div>
                        </div>
                    )}
                </div>
            </Form>

            {isModalOpen && (
                <div className="fixed inset-0 z-100 flex items-center justify-center bg-foreground/40 p-4 backdrop-blur-sm">
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="update-class-title"
                        className="w-full max-w-2xl space-y-5 rounded-xl border border-border bg-card p-6 shadow-xl"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <h2
                                    id="update-class-title"
                                    className="text-lg font-semibold text-foreground"
                                >
                                    Update Student Class
                                </h2>
                                <p className="mt-1 text-sm text-muted">
                                    {selectedCount} student(s) selected
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={closeModal}
                                disabled={isSubmitting}
                                aria-label="Close modal"
                                className="rounded-md p-2 text-muted hover:bg-muted/50 hover:text-foreground disabled:opacity-50"
                            >
                                <X className="size-5" />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            {(
                                [
                                    {
                                        key: "versionId",
                                        label: "Version",
                                        options: versionOptions,
                                    },
                                    {
                                        key: "shiftId",
                                        label: "Shift",
                                        options: shiftOptions,
                                    },
                                    {
                                        key: "classId",
                                        label: "Class",
                                        options: classOptions,
                                    },
                                    {
                                        key: "sectionId",
                                        label: "Section",
                                        options: sectionOptions,
                                    },
                                    {
                                        key: "groupId",
                                        label: "Group",
                                        options: groupOptions,
                                    },
                                ] as const
                            ).map((field) => (
                                <div
                                    key={field.key}
                                    className="space-y-2"
                                >
                                    <label
                                        htmlFor={field.key}
                                        className="text-sm font-medium text-foreground"
                                    >
                                        {field.label}
                                        <span className="ml-1 text-danger">
                                            *
                                        </span>
                                    </label>

                                    <select
                                        id={field.key}
                                        value={classUpdateForm[field.key]}
                                        disabled={isSubmitting}
                                        onChange={(event) =>
                                            setClassUpdateForm((previous) => ({
                                                ...previous,
                                                [field.key]: event.target.value,
                                            }))
                                        }
                                        className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:opacity-50"
                                    >
                                        <option value="">
                                            Select {field.label}
                                        </option>

                                        {field.options.map((option) => (
                                            <option
                                                key={option.id}
                                                value={option.id}
                                            >
                                                {option.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            ))}
                        </div>

                        <div className="flex justify-end gap-3 border-t border-border pt-4">
                            <Button
                                type="cancel"
                                disabled={isSubmitting}
                                onClick={closeModal}
                            >
                                Cancel
                            </Button>

                            <Button
                                type="submit"
                                disabled={isSubmitting || selectedCount === 0}
                                onClick={() => void handleUpdateClass()}
                            >
                                {isSubmitting
                                    ? "Updating..."
                                    : "Confirm Update"}
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
