"use client";

import { useEffect, useMemo } from "react";
import { CheckCheck, RotateCcw } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/common/buttons";
import { Form, FormField, FormSelect } from "@/components/form";
import { cn } from "@/lib/utils";

import {
    ATTENDANCE_STATUS,
    attendanceStatusOptions,
} from "./take-attendance.constants";

import {
    attendanceFilterSchema,
} from "./take-attendance.schema";

import type {
    AttendanceStatus,
    IAttendanceOption,
    IAttendanceStudent,
    IAttendanceRecord,
    IAttendanceFilterForm,
} from "./take-attendance.types";

interface AddAttendanceProps {
    date: string;
    sectionId: string;
    periodId: string;
    sectionOptions: IAttendanceOption[];
    periodOptions: IAttendanceOption[];
    students: IAttendanceStudent[];
    attendances: IAttendanceRecord[];
    onDateChange: (value: string) => void;
    onSectionChange: (value: string) => void;
    onPeriodChange: (value: string) => void;
    onStatusChange: (
        studentId: string,
        status: AttendanceStatus
    ) => void;
    onMarkAllPresent: () => void;
    onMarkAllAbsent: () => void;
    onReset: () => void;
    onSubmit: () => void;
    isSaving?: boolean;
    submitLabel?: string;
    emptyMessage?: string;
    onApplyFilters?: () => void;
}

export default function AddAttendance({
    date,
    sectionId,
    periodId,
    sectionOptions,
    periodOptions,
    students,
    attendances,
    onDateChange,
    onSectionChange,
    onPeriodChange,
    onStatusChange,
    onMarkAllPresent,
    onMarkAllAbsent,
    onReset,
    onSubmit,
    isSaving = false,
    submitLabel = "Save Attendance",
    emptyMessage = "Select date, section and period to take attendance.",
    onApplyFilters
}: AddAttendanceProps) {
    const form = useForm<IAttendanceFilterForm>({
        resolver: zodResolver(attendanceFilterSchema),
        defaultValues: {
            date,
            sectionId,
            periodId,
        },
    });

    useEffect(() => {
        form.setValue("date", date);
        form.setValue("sectionId", sectionId);
        form.setValue("periodId", periodId);
    }, [date, sectionId, periodId, form]);

    const attendanceMap = useMemo(
        () =>
            new Map(
                attendances.map((attendance) => [
                    attendance.studentId,
                    attendance,
                ])
            ),
        [attendances]
    );


    const isFilterComplete = Boolean(date && sectionId && periodId);

    const allAbsent =
        students.length > 0 &&
        students.every(
            (student) =>
                attendanceMap.get(student.id)?.status ===
                ATTENDANCE_STATUS.ABSENT
        );


    return (
        <div className="space-y-6">
            {/* Filters */}
            <section className="rounded-xl border border-border bg-card p-5 shadow-sm">

                <Form
                    form={form}
                    onSubmit={(values) => {
                        onDateChange(values.date);
                        onSectionChange(values.sectionId);
                        onPeriodChange(values.periodId);
                        onApplyFilters?.();
                    }}
                >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        <FormField<IAttendanceFilterForm>
                            name="date"
                            label="Attendance Date"
                            type="date"
                            required
                        />

                        <FormSelect<IAttendanceFilterForm>
                            name="sectionId"
                            label="Section"
                            options={sectionOptions}
                            placeholder="Select section"
                            required
                        />

                        <FormSelect<IAttendanceFilterForm>
                            name="periodId"
                            label="Period"
                            options={periodOptions}
                            placeholder="Select period"
                            required
                        />

                        <Button type="submit">
                            Apply Filters
                        </Button>
                    </div>
                </Form>
            </section>

            {/* Student table */}
            <section className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
                <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-lg font-semibold text-foreground">
                            Student Attendance
                        </h2>

                        <p className="mt-1 text-sm text-muted-foreground">
                            {students.length} students found
                        </p>
                    </div>

                    <Button
                        type="search"
                        onClick={
                            allAbsent
                                ? onMarkAllPresent
                                : onMarkAllAbsent
                        }
                        disabled={!students.length || !isFilterComplete}
                        className={cn(
                            allAbsent
                                ? "border-success/30 text-success hover:bg-success/10"
                                : "border-danger/30 text-danger hover:bg-danger/10"
                        )}
                    >
                        <CheckCheck className="mr-2 h-4 w-4" />
                        {allAbsent ? "All Present" : "All Absent"}
                    </Button>
                </div>

                {!isFilterComplete ? (
                    <div className="p-10 text-center text-sm text-muted-foreground">
                        {emptyMessage}
                    </div>
                ) : !students.length ? (
                    <div className="p-10 text-center text-sm text-muted-foreground">
                        {emptyMessage}
                    </div>
                ) : (

                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[900px] text-left text-sm">
                            <thead className="bg-muted/10 text-muted-foreground">
                                <tr>
                                    <th className="px-4 py-3 font-medium">
                                        Roll
                                    </th>
                                    <th className="px-4 py-3 font-medium">
                                        Admission No.
                                    </th>
                                    <th className="px-4 py-3 font-medium">
                                        Student Name
                                    </th>
                                    <th className="px-4 py-3 font-medium">
                                        Father&apos;s Name
                                    </th>
                                    <th className="px-4 py-3 font-medium">
                                        Attendance Status
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-border">
                                {students.map((student) => {
                                    const status =
                                        attendanceMap.get(student.id)?.status ??
                                        ATTENDANCE_STATUS.PRESENT;

                                    return (
                                        <tr
                                            key={student.id}
                                            className="transition hover:bg-muted/5"
                                        >
                                            <td className="px-4 py-3 font-medium text-foreground">
                                                {student.roll}
                                            </td>

                                            <td className="px-4 py-3 text-muted-foreground">
                                                {student.admissionNo}
                                            </td>

                                            <td className="px-4 py-3 font-medium text-foreground">
                                                {student.studentName}
                                            </td>

                                            <td className="px-4 py-3 text-muted-foreground">
                                                {student.fatherName}
                                            </td>

                                            <td className="px-4 py-3">
                                                <div className="flex flex-wrap gap-2">
                                                    {attendanceStatusOptions.map(
                                                        (option) => {
                                                            const selected =
                                                                status === option.id;

                                                            return (
                                                                <button
                                                                    key={option.id}
                                                                    type="button"
                                                                    onClick={() =>
                                                                        onStatusChange(
                                                                            student.id,
                                                                            option.id as AttendanceStatus
                                                                        )
                                                                    }
                                                                    className={cn(
                                                                        "rounded-md border px-3 py-1.5 text-xs font-medium transition",
                                                                        selected
                                                                            ? getSelectedStatusClass(
                                                                                option.id as AttendanceStatus
                                                                            )
                                                                            : "border-border bg-background text-muted-foreground hover:bg-muted/10"
                                                                    )}
                                                                >
                                                                    {option.name}
                                                                </button>
                                                            );
                                                        }
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}

                <div className="flex flex-col-reverse gap-3 border-t border-border p-4 sm:flex-row sm:justify-end">
                    <Button
                        type="reset"
                        onClick={onReset}
                    >
                        <RotateCcw className="mr-2 h-4 w-4" />
                        Reset
                    </Button>

                    <Button
                        type="submit"
                        onClick={onSubmit}
                        loading={isSaving}
                        loadingText="Updating..."
                        disabled={
                            !isFilterComplete ||
                            !students.length ||
                            isSaving
                        }
                    >
                        {submitLabel}
                    </Button>
                </div>
            </section>
        </div>
    );
}



function getSelectedStatusClass(status: AttendanceStatus) {
    switch (status) {
        case ATTENDANCE_STATUS.PRESENT:
            return "border-success bg-success/10 text-success";

        case ATTENDANCE_STATUS.ABSENT:
            return "border-danger bg-danger/10 text-danger";

        case ATTENDANCE_STATUS.LATE:
            return "border-info bg-info/10 text-info";

        case ATTENDANCE_STATUS.LEAVE:
            return "border-amber-500 bg-amber-500/10 text-amber-600";

        default:
            return "border-border bg-background text-foreground";
    }
}