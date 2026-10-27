"use client";

import { useMemo, useState } from "react";
import { CalendarCheck2 } from "lucide-react";

import { cn } from "@/lib/utils";


import {
    EMPTY_ATTENDANCE_VALUES,
    initialAttendanceStudents,
    periodOptions,
    sectionOptions,
} from "../take/take-attendance.constants";

import type {
    AttendanceStatus,
    IAttendanceRecord,
} from "../take/take-attendance.types";
import AddAttendance from "../take/AddAttendance";
// import AddAttendance from "../take/AddAttendance";

const demoSavedAttendance: Record<string, AttendanceStatus> = {
    "student-001": "present",
    "student-002": "absent",
    "student-003": "late",
};

export default function UpdateAttendancePage() {
    const [date, setDate] = useState(
        EMPTY_ATTENDANCE_VALUES.date
    );

    const [sectionId, setSectionId] = useState("");
    const [periodId, setPeriodId] = useState("");

    const [attendances, setAttendances] = useState<
        IAttendanceRecord[]
    >([]);

    const [originalAttendances, setOriginalAttendances] = useState<
        IAttendanceRecord[]
    >([]);

    const [message, setMessage] = useState("");
    const [isSaving, setIsSaving] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);
    const [savedKey, setSavedKey] = useState("");

    const currentKey = `${date}-${sectionId}-${periodId}`;

    const students = useMemo(
        () =>
            initialAttendanceStudents.filter(
                (student) => student.sectionId === sectionId
            ),
        [sectionId]
    );

    const isFilterComplete = Boolean(
        date && sectionId && periodId
    );



    function handleStatusChange(
        studentId: string,
        status: AttendanceStatus
    ) {
        setAttendances((previous) =>
            previous.map((record) =>
                record.studentId === studentId
                    ? { ...record, status }
                    : record
            )
        );

        setMessage("");
        setSavedKey("");
    }

    function handleApplyFilters() {
        if (!date || !sectionId || !periodId) {
            setMessage("Please select date, section and period.");
            return;
        }

        const savedAttendance: IAttendanceRecord[] = students.map(
            (student) => ({
                studentId: student.id,
                status: demoSavedAttendance[student.id] ?? "present",
            }),
        );

        setAttendances(savedAttendance);
        setOriginalAttendances(
            savedAttendance.map((record) => ({ ...record })),
        );

        setIsLoaded(true);
        setSavedKey("");
        setMessage("");
    }

    function handleMarkAllPresent() {
        setAttendances((previous) =>
            previous.map((record) => ({
                ...record,
                status: "present",
            }))
        );

        setMessage("");
        setSavedKey("");
    }

    function handleMarkAllAbsent() {
        setAttendances((previous) =>
            previous.map((record) => ({
                ...record,
                status: "absent",
            }))
        );

        setMessage("");
        setSavedKey("");
    }

    function handleReset() {
        setAttendances(
            originalAttendances.map((record) => ({ ...record }))
        );

        setMessage("");
        setSavedKey("");
    }

    function handleSectionChange(value: string) {
        setSectionId(value);
    }

    function handlePeriodChange(value: string) {
        setPeriodId(value);
    }

    function handleDateChange(value: string) {
        setDate(value);
    }

    async function handleUpdate() {
        if (!isFilterComplete) {
            setMessage("Please select date, section and period.");
            return;
        }

        if (!isLoaded || !students.length) {
            setMessage("No attendance records found to update.");
            return;
        }

        setIsSaving(true);
        setMessage("");

        try {
            const payload = {
                date,
                sectionId,
                periodId,
                attendances: attendances.map((record) => ({
                    studentId: record.studentId,
                    status: record.status,
                })),
            };

            // Demo only: connect your update attendance API mutation here.
            console.log("Update attendance payload:", payload);

            setOriginalAttendances(
                attendances.map((record) => ({ ...record }))
            );

            setSavedKey(currentKey);
            setMessage(
                "Attendance update prepared successfully. Connect the API to save changes permanently."
            );
        } catch {
            setMessage("Unable to update attendance.");
        } finally {
            setIsSaving(false);
        }
    }

    return (
        <div className="space-y-6 p-4 md:p-6">
            <div className="flex items-center gap-3">
                <div className="rounded-xl bg-primary/10 p-3 text-primary">
                    <CalendarCheck2 className="h-4 w-4" />
                </div>

                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-foreground">
                        Update Attendance
                    </h1>

                </div>
            </div>

            <AddAttendance
                date={date}
                sectionId={sectionId}
                periodId={periodId}
                sectionOptions={sectionOptions}
                periodOptions={periodOptions}
                students={isLoaded ? students : []}
                attendances={attendances}
                onDateChange={handleDateChange}
                onSectionChange={handleSectionChange}
                onPeriodChange={handlePeriodChange}
                onStatusChange={handleStatusChange}
                onMarkAllPresent={handleMarkAllPresent}
                onMarkAllAbsent={handleMarkAllAbsent}
                onReset={handleReset}
                onSubmit={handleUpdate}
                onApplyFilters={handleApplyFilters}
                isSaving={isSaving}
                submitLabel="Update Attendance"
                emptyMessage={
                    isFilterComplete
                        ? "No existing attendance records found."
                        : "Select date, section and period, then apply filters to load attendance."
                }
            />

            {message && (
                <div
                    role="status"
                    className={cn(
                        "rounded-lg border p-3 text-sm",
                        savedKey === currentKey
                            ? "border-success/30 bg-success/10 text-success"
                            : "border-info/30 bg-info/10 text-info"
                    )}
                >
                    {message}
                </div>
            )}
        </div>
    );
}