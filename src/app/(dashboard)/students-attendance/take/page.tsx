"use client";

import { useMemo, useState } from "react";
import { CalendarCheck2 } from "lucide-react";

import { cn } from "@/lib/utils";

import AddAttendance from "./AddAttendance";

import {
    EMPTY_ATTENDANCE_VALUES,
    initialAttendanceStudents,
    periodOptions,
    sectionOptions,
} from "./take-attendance.constants";

import type {
    AttendanceStatus,
    IAttendanceRecord,
} from "./take-attendance.types";

export default function TakeAttendancePage() {
    const [date, setDate] = useState(
        EMPTY_ATTENDANCE_VALUES.date
    );

    const [sectionId, setSectionId] = useState("");
    const [periodId, setPeriodId] = useState("");

    const [attendances, setAttendances] = useState<
        IAttendanceRecord[]
    >([]);

    const [message, setMessage] = useState("");
    const [isSaving, setIsSaving] = useState(false);
    const [savedKey, setSavedKey] = useState("");

    const currentKey = `${date}-${sectionId}-${periodId}`;

    const students = useMemo(
        () =>
            initialAttendanceStudents.filter(
                (student) => student.sectionId === sectionId
            ),
        [sectionId]
    );

    function handleStatusChange(
        studentId: string,
        status: AttendanceStatus
    ) {
        setAttendances((previous) => {
            const existing = previous.find(
                (item) => item.studentId === studentId
            );

            if (existing) {
                return previous.map((item) =>
                    item.studentId === studentId
                        ? { ...item, status }
                        : item
                );
            }

            return [...previous, { studentId, status }];
        });

        setMessage("");
    }

    function handleMarkAllPresent() {
        setAttendances((previous) => {
            const otherStudents = previous.filter(
                (item) =>
                    !students.some(
                        (student) => student.id === item.studentId
                    )
            );

            return [
                ...otherStudents,
                ...students.map((student) => ({
                    studentId: student.id,
                    status: "present" as const,
                })),
            ];
        });

        setMessage("");
    }

    function handleMarkAllAbsent() {
        setAttendances((previous) => {
            const otherStudents = previous.filter(
                (item) =>
                    !students.some(
                        (student) => student.id === item.studentId
                    )
            );

            return [
                ...otherStudents,
                ...students.map((student) => ({
                    studentId: student.id,
                    status: "absent" as const,
                })),
            ];
        });

        setMessage("");
        setSavedKey("");
    }

    function handleReset() {
        setAttendances((previous) =>
            previous.filter(
                (item) =>
                    !students.some(
                        (student) => student.id === item.studentId
                    )
            )
        );

        setMessage("");
        setSavedKey("");
    }

    async function handleSubmit() {
        if (!date || !sectionId || !periodId) {
            setMessage("Please select date, section and period.");
            return;
        }

        if (!students.length) {
            setMessage("No students found for the selected section.");
            return;
        }

        setIsSaving(true);
        setMessage("");

        try {
            const payload = {
                date,
                sectionId,
                periodId,
                attendances: students.map((student) => {
                    const record = attendances.find(
                        (item) => item.studentId === student.id
                    );

                    return {
                        studentId: student.id,
                        status: record?.status ?? "present",
                    };
                }),
            };

            // Demo only: connect your attendance API mutation here.
            console.log("Attendance payload:", payload);

            setSavedKey(currentKey);
            setMessage(
                "Attendance data is ready. Connect the API to save it permanently."
            );
        } catch {
            setMessage("Unable to prepare attendance data.");
        } finally {
            setIsSaving(false);
        }
    }

    function handleSectionChange(value: string) {
        setSectionId(value);
        setAttendances([]);
        setMessage("");
        setSavedKey("");
    }

    function handlePeriodChange(value: string) {
        setPeriodId(value);
        setMessage("");
        setSavedKey("");
    }

    function handleDateChange(value: string) {
        setDate(value);
        setMessage("");
        setSavedKey("");
    }

    return (
        <div className="space-y-6 p-4 md:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                    <div className="rounded-xl bg-primary/10 p-3 text-primary">
                        <CalendarCheck2 className="h-4 w-4" />
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-foreground">
                            Take Attendance
                        </h1>

                    </div>
                </div>
            </div>

            <AddAttendance
                date={date}
                sectionId={sectionId}
                periodId={periodId}
                sectionOptions={sectionOptions}
                periodOptions={periodOptions}
                students={students}
                attendances={attendances}
                onDateChange={handleDateChange}
                onSectionChange={handleSectionChange}
                onPeriodChange={handlePeriodChange}
                onStatusChange={handleStatusChange}
                onMarkAllPresent={handleMarkAllPresent}
                onMarkAllAbsent={handleMarkAllAbsent}
                onReset={handleReset}
                onSubmit={handleSubmit}
                isSaving={isSaving}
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