
"use client";

import { useState } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MessageSquareText, X } from "lucide-react";

import { Button } from "@/components/common/buttons";
import { Form } from "@/components/form";
import { IStudentFilter, ReusableFilter } from "@/components/common/filter/ReusableFilter";

import type { ICreateBulkStudentRequest } from "../registration/student.types";
import { getStudentDefaultValues } from "../registration/student.constants";
import { studentSchema } from "../registration/student.schema";

interface IStatusUpdate {
    id: string;
    studentId: string;
    roll: string;
    name: string;
    fatherName: string;
    motherName: string;
    mobile: string;
    isActive: boolean;
    selected?: boolean;
}

interface IStudentStatusForm {
    studentIds: string[];
    comment?: string;
}

const demoStudents: IStatusUpdate[] = [
    {
        id: "student-001",
        roll: "1",
        studentId: "2026-001",
        name: "Rahim Ahmed",
        fatherName: "Karim Ahmed",
        motherName: "Fatema Begum",
        mobile: "01700000001",
        isActive: true,
    },
    {
        id: "student-002",
        roll: "2",
        studentId: "2026-002",
        name: "Nusrat Jahan",
        fatherName: "Abdul Hakim",
        motherName: "Salma Begum",
        mobile: "01700000002",
        isActive: true,
    },
    {
        id: "student-003",
        roll: "3",
        studentId: "2026-003",
        name: "Sabbir Hossain",
        fatherName: "Jamal Hossain",
        motherName: "Rokeya Begum",
        mobile: "01700000003",
        isActive: false,
    },
    {
        id: "student-004",
        roll: "4",
        studentId: "2026-004",
        name: "Priya Akter",
        fatherName: "Bimal Chandra",
        motherName: "Mita Rani",
        mobile: "01700000004",
        isActive: false,
    },
];

export default function StudentUpdateStatus() {
    const [students, setStudents] = useState<IStatusUpdate[]>([]);
    const [hasSearched, setHasSearched] = useState(false);
    const [isSearching, setIsSearching] = useState(false);
    const [isCommentModalOpen, setIsCommentModalOpen] = useState(false);
    const [selectedStatus, setSelectedStatus] = useState("active");
    const [comment, setComment] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const form = useForm<ICreateBulkStudentRequest>({
        resolver: zodResolver(studentSchema) as Resolver<ICreateBulkStudentRequest>,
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

    const handleSearch = async (values: IStudentFilter) => {
        setIsSearching(true);
        setHasSearched(false);

        try {
            form.setValue("year", values.year as string);
            form.setValue("section", values.section as string);
            form.setValue("group", values.group as string);

            setSelectedStatus(values.status as string);
            setComment("");
            setIsCommentModalOpen(false);

            const isActive = values.status === "active";

            setStudents(
                demoStudents
                    .filter(
                        (student) => student.isActive === isActive,
                    )
                    .map((student) => ({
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

    // Disable: send studentIds + comment.
    const handleDisableStudents = async () => {
        const trimmedComment = comment.trim();

        if (
            selectedCount === 0 ||
            !trimmedComment ||
            isSubmitting
        ) {
            return;
        }

        const payload: IStudentStatusForm = {
            studentIds: selectedStudents.map(
                (student) => student.id,
            ),
            comment: trimmedComment,
        };

        setIsSubmitting(true);

        try {
            // TODO: Replace with your RTK Query mutation.
            console.log("Disable students payload:", payload);

            // Demo UI update. Apply this after API success in production.
            const selectedIds = new Set(payload.studentIds);

            setStudents((previous) =>
                previous.map((student) =>
                    selectedIds.has(student.id)
                        ? {
                            ...student,
                            isActive: false,
                            selected: false,
                        }
                        : student,
                ),
            );

            setComment("");
            setIsCommentModalOpen(false);
        } catch (error) {
            console.error("Failed to disable students:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    // Enable: send only the studentIds array.
    const handleEnableStudents = async () => {
        if (selectedCount === 0 || isSubmitting) {
            return;
        }

        const payload = selectedStudents.map(
            (student) => student.id,
        );

        setIsSubmitting(true);

        try {
            // TODO: Replace with your RTK Query mutation.
            console.log("Enable students payload:", payload);

            // Demo UI update. Apply this after API success in production.
            const selectedIds = new Set(payload);

            setStudents((previous) =>
                previous.map((student) =>
                    selectedIds.has(student.id)
                        ? {
                            ...student,
                            isActive: true,
                            selected: false,
                        }
                        : student,
                ),
            );
        } catch (error) {
            console.error("Failed to enable students:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleStatusButtonClick = () => {
        if (selectedCount === 0 || isSubmitting) {
            return;
        }

        if (selectedStatus === "inactive") {
            void handleEnableStudents();
            return;
        }

        setIsCommentModalOpen(true);
    };

    const closeCommentModal = () => {
        if (isSubmitting) return;

        setIsCommentModalOpen(false);
        setComment("");
    };

    return (
        <>
            <Form form={form} onSubmit={() => undefined}>
                <div className="w-full space-y-5">
                    <ReusableFilter
                        fields={["year", "section", "group", "status"]}
                        onSearch={handleSearch}
                        isSearching={isSearching}
                    />

                    {hasSearched && (
                        <div className="overflow-hidden rounded-xl border border-border bg-card">
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-250 border-collapse text-sm">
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
                                                "Roll",
                                                "Student ID",
                                                "Student Name",
                                                "Father Name",
                                                "Mother Name",
                                                "Mobile No.",
                                                "Status",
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
                                                    {student.roll}
                                                </td>
                                                <td className="px-3 py-3">
                                                    {student.studentId}
                                                </td>
                                                <td className="px-3 py-3">
                                                    {student.name}
                                                </td>
                                                <td className="px-3 py-3">
                                                    {student.fatherName}
                                                </td>
                                                <td className="px-3 py-3">
                                                    {student.motherName}
                                                </td>
                                                <td className="px-3 py-3">
                                                    {student.mobile}
                                                </td>

                                                <td className="px-3 py-3">
                                                    <span
                                                        className={
                                                            student.isActive
                                                                ? "rounded-full bg-success/10 px-2.5 py-1 text-xs font-medium text-success"
                                                                : "rounded-full bg-danger/10 px-2.5 py-1 text-xs font-medium text-danger"
                                                        }
                                                    >
                                                        {student.isActive
                                                            ? "Active"
                                                            : "Disabled"}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}

                                        {students.length === 0 && (
                                            <tr>
                                                <td
                                                    colSpan={8}
                                                    className="px-4 py-10 text-center text-muted"
                                                >
                                                    No students found for the
                                                    selected filters.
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
                                    disabled={
                                        selectedCount === 0 || isSubmitting
                                    }
                                    onClick={handleStatusButtonClick}
                                >
                                    {selectedStatus === "inactive" ? (
                                        "Enable"
                                    ) : (
                                        <>
                                            Disable
                                        </>
                                    )}
                                </Button>
                            </div>
                        </div>
                    )}
                </div>
            </Form>

            {isCommentModalOpen && (
                <div className="fixed inset-0 z-100 flex items-center justify-center bg-foreground/40 p-4 backdrop-blur-sm">
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="disable-student-title"
                        className="w-full max-w-lg space-y-5 rounded-xl border border-border bg-card p-6 shadow-xl"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <h2
                                    id="disable-student-title"
                                    className="text-lg font-semibold text-foreground"
                                >
                                    Disable Students
                                </h2>

                                <p className="mt-1 text-sm text-muted">
                                    {selectedCount} student(s) selected
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={closeCommentModal}
                                disabled={isSubmitting}
                                className="rounded-md p-2 text-muted hover:bg-muted/50 hover:text-foreground disabled:opacity-50"
                                aria-label="Close modal"
                            >
                                <X className="size-5" />
                            </button>
                        </div>

                        <div className="space-y-2">
                            <label
                                htmlFor="disable-comment"
                                className="text-sm font-medium text-foreground"
                            >
                                Comment / Reason
                                <span className="ml-1 text-danger">*</span>
                            </label>

                            <textarea
                                id="disable-comment"
                                value={comment}
                                onChange={(event) =>
                                    setComment(event.target.value)
                                }
                                placeholder="Write why these students should be disabled..."
                                rows={4}
                                required
                                disabled={isSubmitting}
                                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:opacity-50"
                            />
                        </div>

                        <div className="flex justify-end gap-3">
                            <Button
                                type="cancel"
                                disabled={isSubmitting}
                                onClick={closeCommentModal}
                            >
                                Cancel
                            </Button>

                            <Button
                                type="submit"
                                disabled={
                                    !comment.trim() ||
                                    selectedCount === 0 ||
                                    isSubmitting
                                }
                                onClick={() => void handleDisableStudents()}
                            >
                                {isSubmitting
                                    ? "Disabling..."
                                    : "Confirm Disable"}
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}