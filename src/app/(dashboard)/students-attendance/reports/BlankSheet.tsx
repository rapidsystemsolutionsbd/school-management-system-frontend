
"use client";

import { useState } from "react";

import {
    IStudentFilter,
    ReusableFilter,
} from "@/components/common/filter/ReusableFilter";

import { ReportColumn } from "../../students/reports/report.types";
import { downloadAttendanceBlankPdf } from "./attendanceBlankPdf";
import { Button } from "@/components/common/buttons";
import { FileDown, Printer } from "lucide-react";
import { IAttendanceBlankRow } from "./attendance.type";
import { dummyAttendanceData } from "./blankData";




export default function BlankSheet() {
    const [hasSearched, setHasSearched] = useState(false);
    const [isSearching, setIsSearching] = useState(false);

    const [selectedFilters, setSelectedFilters] = useState({
        year: "",
        section: [] as string[],
        months: "",
    });

    const handleSearch = async (values: IStudentFilter) => {
        setIsSearching(true);
        setHasSearched(false);

        try {
            setSelectedFilters({
                year: typeof values.year === "string" ? values.year : "",
                section: Array.isArray(values.section) ? values.section : [],
                months: typeof values.months === "string" ? values.months : "",
            });

            setHasSearched(true);
        } catch (error) {
            console.error("Failed to load students:", error);
            setHasSearched(false);
        } finally {
            setIsSearching(false);
        }
    };

    const getAttendanceColumns = (
        month: string,
    ): ReportColumn<IAttendanceBlankRow>[] => {
        const columns: ReportColumn<IAttendanceBlankRow>[] = [
            { key: "roll", header: "Roll" },
            { key: "studentId", header: "Student ID" },
            { key: "studentName", header: "Name" },
        ];

        for (let day = 1; day <= 31; day++) {
            columns.push({
                key: `${month}_${day}`,
                header: String(day),
            });
        }


        return columns;
    };

    const attendanceColumns = getAttendanceColumns(
        selectedFilters.months,
    );
    const sectionReports = dummyAttendanceData.map((item) => {
        const rows: IAttendanceBlankRow[] = item.students.map((student) => {
            const row: IAttendanceBlankRow = {
                roll: student.roll,
                studentId: student.studentId,
                studentName: student.studentName,
            };

            for (let day = 1; day <= 31; day++) {
                row[`${selectedFilters.months}_${day}`] = "";
            }

            return row;
        });

        return {
            section: item.section,
            rows,
            columns: attendanceColumns,
        };
    });
    const [isExporting, setIsExporting] = useState(false);

    const handlePrint = async () => {
        try {
            await downloadAttendanceBlankPdf({
                schoolName: "Central Coronation High School",
                schoolAddress: "Duptara, Araihazar, Narayanganj",
                title: "Attendance Blank Sheet",
                logoUrl: "/logo.jpg",
                year: selectedFilters.year,
                month: selectedFilters.months,
                sections: sectionReports.map((item) => ({
                    title: `Section: ${item.section}`,
                    columns: item.columns,
                    data: item.rows,
                })),
                action: "print",
            });
        } catch (error) {
            console.error("PDF printing failed:", error);
            window.alert("Failed to print PDF.");
        }
    };

    const handleDownloadPdf = async () => {
        setIsExporting(true);

        try {
            await downloadAttendanceBlankPdf({
                schoolName: "Central Coronation High School",
                schoolAddress: "Duptara, Araihazar, Narayanganj",
                title: "Attendance Blank Sheet",
                logoUrl: "/logo.jpg",
                year: selectedFilters.year,
                month: selectedFilters.months,

                sections: sectionReports.map((item) => ({
                    title: `Section: ${item.section}`,
                    columns: item.columns,
                    data: item.rows,
                })),
            });
        } catch (error) {
            console.error("PDF generation failed:", error);
            window.alert("Failed to generate PDF.");
        } finally {
            setIsExporting(false);
        }
    };

    return (
        <div className="w-full space-y-5">
            <ReusableFilter
                fields={["year", "section", "months"]}
                multiple={["section"]}
                onSearch={handleSearch}
                isSearching={isSearching}
            />

            {hasSearched && (
                <div className="space-y-4">
                    <div className="flex flex-wrap gap-3">
                        <Button
                            type="submit"
                            onClick={handleDownloadPdf}
                            disabled={isExporting}
                        >
                            <FileDown className="mr-2 size-4" />
                            Download PDF
                        </Button>

                        <Button
                            type="search"
                            onClick={handlePrint}
                            disabled={isExporting}
                        >
                            <Printer className="mr-2 size-4" />
                            Print
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}
