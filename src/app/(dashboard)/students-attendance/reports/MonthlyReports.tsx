"use client";

import { useMemo, useState } from "react";
import { Download, Printer } from "lucide-react";

import { Button } from "@/components/common/buttons";
import {
    IStudentFilter,
    ReusableFilter,
} from "@/components/common/filter/ReusableFilter";

import {
    IMonthlyAttdendanceResponse,
    IAttendanceStudentMonthlyReports,
    IMonthlyAttendancePdfSection,
} from "./attendance.type";


import {
    downloadMonthlyAttendancePdf,
} from "./monthlyAttendancePdf";
import { dummyAttendanceData } from "./monthlyData";

function getMonthNumber(month: string): number {
    const numericMonth = Number(month);

    if (numericMonth >= 1 && numericMonth <= 12) {
        return numericMonth;
    }

    return new Date(`${month} 1, 2000`).getMonth() + 1;
}

function getDaysInMonth(year: number, month: string): number {
    return new Date(year, getMonthNumber(month), 0).getDate();
}

function getAttendanceStatus(
    day: number,
    student: IAttendanceStudentMonthlyReports,
): string {
    if (student.present.includes(day)) return "P";
    if (student.absent.includes(day)) return "A";
    if (student.leave.includes(day)) return "L";

    return "";
}

export default function MonthlyAttendanceReport() {
    const [hasSearched, setHasSearched] = useState(false);
    const [isSearching, setIsSearching] = useState(false);
    const [isExporting, setIsExporting] = useState(false);

    const [selectedFilters, setSelectedFilters] = useState({
        year: "",
        section: [] as string[],
        months: "",
    });

    const [monthlyAttendanceData, setMonthlyAttendanceData] = useState<
        IMonthlyAttdendanceResponse[]
    >([]);

    // Search using dummy data
    const handleSearch = async (values: IStudentFilter) => {
        setIsSearching(true);
        setHasSearched(false);

        try {
            const filters = {
                year:
                    typeof values.year === "string"
                        ? values.year
                        : "",
                section: Array.isArray(values.section)
                    ? values.section
                    : typeof values.section === "string" && values.section
                        ? [values.section]
                        : [],
                months:
                    typeof values.months === "string"
                        ? values.months
                        : "",
            };

            setSelectedFilters(filters);

            // Simulate getting data from backend using dummy data
            const response: IMonthlyAttdendanceResponse[] =
                dummyAttendanceData;

            setMonthlyAttendanceData(response);
            setHasSearched(true);
        } catch (error) {
            console.error("Failed to load attendance:", error);
            setMonthlyAttendanceData([]);
            setHasSearched(false);
        } finally {
            setIsSearching(false);
        }
    };

    const daysInMonth = useMemo(() => {
        if (!selectedFilters.year || !selectedFilters.months) {
            return 0;
        }

        return getDaysInMonth(
            Number(selectedFilters.year),
            selectedFilters.months,
        );
    }, [selectedFilters.year, selectedFilters.months]);

    // PDF Download / Print
    const handleExport = async (action: "download" | "print") => {
        if (monthlyAttendanceData.length === 0) return;

        setIsExporting(true);

        try {
            const pdfSections: IMonthlyAttendancePdfSection[] =
                monthlyAttendanceData.map((item) => ({
                    section: item.section,
                    students: item.students,
                }));

            await downloadMonthlyAttendancePdf({
                year: Number(selectedFilters.year),
                month: selectedFilters.months,
                sections: pdfSections,
                action,
            });
        } catch (error) {
            console.error("Monthly attendance export failed:", error);

            window.alert(
                error instanceof Error
                    ? error.message
                    : "Failed to generate the attendance report.",
            );
        } finally {
            setIsExporting(false);
        }
    };

    return (
        <div className="w-full space-y-5">
            {/* Page Heading */}
            <div>
                <h1 className="text-2xl font-semibold text-foreground">
                    Monthly Attendance Report
                </h1>

                <p className="mt-1 text-sm text-muted-foreground">
                    View and export monthly student attendance.
                </p>
            </div>

            {/* Filters */}
            <ReusableFilter
                fields={["year", "section", "months"]}
                multiple={["section"]}
                onSearch={handleSearch}
                isSearching={isSearching}
            />

            {/* Report */}
            {hasSearched && (
                <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 className="text-lg font-semibold text-foreground">
                                Attendance Summary
                            </h2>

                            <p className="text-sm text-muted-foreground">
                                {selectedFilters.months} {selectedFilters.year}
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <Button
                                type="submit"
                                onClick={() => handleExport("download")}
                                disabled={
                                    monthlyAttendanceData.length === 0 ||
                                    isExporting
                                }
                            >
                                <Download className="mr-2 size-4" />
                                {isExporting
                                    ? "Generating..."
                                    : "Download PDF"}
                            </Button>

                            <Button
                                type="search"
                                onClick={() => handleExport("print")}
                                disabled={
                                    monthlyAttendanceData.length === 0 ||
                                    isExporting
                                }
                            >
                                <Printer className="mr-2 size-4" />
                                Print
                            </Button>
                        </div>
                    </div>

                    {monthlyAttendanceData.length === 0 ? (
                        <div className="rounded-xl border border-border bg-card px-4 py-12 text-center">
                            <p className="font-medium text-foreground">
                                No attendance records found.
                            </p>
                        </div>
                    ) : (
                        monthlyAttendanceData.map((sectionData) => (
                            <div
                                key={`${sectionData.year}-${sectionData.month}-${sectionData.section}`}
                                className="overflow-hidden rounded-xl border border-border bg-card shadow-sm"
                            >
                                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3">
                                    <h3 className="font-semibold text-foreground">
                                        Section: {sectionData.section}
                                    </h3>

                                    <span className="text-sm text-muted-foreground">
                                        Students: {sectionData.students.length}
                                    </span>
                                </div>

                                <div className="overflow-x-auto">
                                    <table className="w-full border-collapse text-left text-sm">
                                        <thead className="bg-muted/50">
                                            <tr>
                                                <th className="whitespace-nowrap border-b border-border px-3 py-3 font-semibold">
                                                    Roll
                                                </th>

                                                <th className="whitespace-nowrap border-b border-border px-3 py-3 font-semibold">
                                                    Student ID
                                                </th>

                                                <th className="min-w-44 whitespace-nowrap border-b border-border px-3 py-3 font-semibold">
                                                    Student Name
                                                </th>

                                                {Array.from(
                                                    { length: daysInMonth },
                                                    (_, index) => (
                                                        <th
                                                            key={index + 1}
                                                            className="min-w-8 border-b border-border px-2 py-3 text-center font-semibold"
                                                        >
                                                            {index + 1}
                                                        </th>
                                                    ),
                                                )}

                                                <th className="border-b border-border px-3 py-3 text-center font-semibold text-success">
                                                    P
                                                </th>

                                                <th className="border-b border-border px-3 py-3 text-center font-semibold text-destructive">
                                                    A
                                                </th>

                                                <th className="border-b border-border px-3 py-3 text-center font-semibold text-muted-foreground">
                                                    L
                                                </th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {sectionData.students.map(
                                                (student, rowIndex) => (
                                                    <tr
                                                        key={student.studentId}
                                                        className={
                                                            rowIndex % 2 === 0
                                                                ? "bg-muted/20"
                                                                : "bg-card"
                                                        }
                                                    >
                                                        <td className="whitespace-nowrap border-b border-border px-3 py-2">
                                                            {student.roll}
                                                        </td>

                                                        <td className="whitespace-nowrap border-b border-border px-3 py-2">
                                                            {student.studentId}
                                                        </td>

                                                        <td className="whitespace-nowrap border-b border-border px-3 py-2 font-medium">
                                                            {student.studentName}
                                                        </td>

                                                        {Array.from(
                                                            { length: daysInMonth },
                                                            (_, index) => (
                                                                <td
                                                                    key={index + 1}
                                                                    className="border-b border-border px-2 py-2 text-center"
                                                                >
                                                                    {getAttendanceStatus(
                                                                        index + 1,
                                                                        student,
                                                                    )}
                                                                </td>
                                                            ),
                                                        )}

                                                        <td className="border-b border-border px-3 py-2 text-center font-semibold">
                                                            {student.present.length}
                                                        </td>

                                                        <td className="border-b border-border px-3 py-2 text-center font-semibold">
                                                            {student.absent.length}
                                                        </td>

                                                        <td className="border-b border-border px-3 py-2 text-center font-semibold">
                                                            {student.leave.length}
                                                        </td>
                                                    </tr>
                                                ),
                                            )}
                                        </tbody>
                                    </table>
                                </div>

                                <div className="flex flex-wrap gap-x-5 gap-y-2 px-4 py-3 text-xs text-muted-foreground">
                                    <span>
                                        <strong className="text-success">P</strong>{" "}
                                        Present
                                    </span>

                                    <span>
                                        <strong className="text-destructive">A</strong>{" "}
                                        Absent
                                    </span>

                                    <span>
                                        <strong>L</strong> Leave
                                    </span>

                                    <span>
                                        Blank = No attendance status
                                    </span>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
}