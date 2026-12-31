"use client";

import { useState } from "react";
import {
    Printer,
    FileDown,
    FileSpreadsheet,
} from "lucide-react";

import { Button } from "@/components/common/buttons";

import { printReport } from "./reportPrint";
import { downloadReportPdf } from "./reportPdf";
import { downloadReportExcel } from "./reportExcel";
import { ReportColumn, ReportConfig } from "@/app/(dashboard)/students/reports/report.types";
import { IFilter, ISearchItemId } from "@/app/(dashboard)/students/reports/StudentReport";
import { IStudent } from "@/app/(dashboard)/students/update/student.type";
import { useGetStudentsReportQuery } from "@/lib/api/studentApi";


interface ReportActionsProps {
    selectedFilterId: ISearchItemId;
    selectedFilterValue: IFilter;
    studentColumns: ReportColumn<IStudent>[]
}

export function ReportActions({
    selectedFilterId,
    selectedFilterValue,
    studentColumns
}: ReportActionsProps) {

    const [isExportingPdf, setIsExportingPdf] = useState(false);

    const filters = Object.entries(selectedFilterId || []).map(([key, value]) => ({
        key,
        value,
    }));

    const {
        data: studentData,
    } = useGetStudentsReportQuery({
        filters,
        page: 1,
        pageSize: 20000,
    });

    const reportConfig: ReportConfig<IStudent> = {
        title: `Student Report-${selectedFilterValue.academicYear}`,
        fileName: `student-report-${selectedFilterValue.academicYear || "year"}-${selectedFilterValue.class}-${selectedFilterValue.section}`,

        schoolName: "Central Coronation High School",
        schoolAddress: "Duptara, Araihazar, Narayanganj",
        logoUrl: "/logo.jpg",
        footerText: "School Management System",
        metadata: [
            {
                label: "Version",
                value: selectedFilterValue.version as string || "-",
            },
            {
                label: "Shift",
                value: selectedFilterValue.shift as string || "-",
            },
            {
                label: "Class",
                value: selectedFilterValue.class as string || "-",
            },
            {
                label: "Section",
                value: selectedFilterValue.section as string || "-",
            },
            {
                label: "Total",
                value: studentData?.items.length || 0,
            },
            {
                label: "Date",
                value: new Date().toLocaleDateString(),
            },
        ],
        columns: studentColumns,
        data: (studentData?.items || []).map((student, index) => ({
            ...student,
            sl: index + 1,
        }))
    };

    const hasData = (studentData?.items?.length ?? 0) > 0;



    const handlePdf = async () => {


        if (isExportingPdf) return;

        setIsExportingPdf(true);

        try {
            await downloadReportPdf(reportConfig);
        } catch (error) {
            console.error("PDF export failed:", error);
            window.alert("Failed to generate PDF.");
        } finally {
            setIsExportingPdf(false);
        }
    };

    return (
        <div className="flex flex-wrap items-center gap-2">
            <Button
                type="reset"
                onClick={() => printReport(reportConfig)}
            // disabled={!hasData}
            >
                <Printer className="mr-2 size-4" />
                Print Result
            </Button>

            <Button
                type="search"
                onClick={handlePdf}
                disabled={isExportingPdf}
            >
                <FileDown className="mr-2 size-4" />
                {isExportingPdf ? "Generating PDF..." : "Download PDF"}
            </Button>

            <Button
                type="submit"
                onClick={() => downloadReportExcel(reportConfig)}
            // disabled={!hasData}
            >
                <FileSpreadsheet className="mr-2 size-4" />
                Download Excel
            </Button>
        </div>
    );
}
