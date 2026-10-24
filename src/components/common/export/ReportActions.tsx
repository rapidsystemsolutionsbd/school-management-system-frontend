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
import { ReportConfig } from "@/app/(dashboard)/students/reports/report.types";


interface ReportActionsProps<T extends object> {
    config: ReportConfig<T>;
}

export function ReportActions<T extends object>({
    config,
}: ReportActionsProps<T>) {
    const [isExportingPdf, setIsExportingPdf] = useState(false);

    const hasData = config.data.length > 0;

    const handlePdf = async () => {
        if (!hasData || isExportingPdf) return;

        setIsExportingPdf(true);

        try {
            await downloadReportPdf(config);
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
                onClick={() => printReport(config)}
                disabled={!hasData}
            >
                <Printer className="mr-2 size-4" />
                Print Result
            </Button>

            <Button
                type="search"
                onClick={handlePdf}
                disabled={!hasData || isExportingPdf}
            >
                <FileDown className="mr-2 size-4" />
                {isExportingPdf ? "Generating PDF..." : "Download PDF"}
            </Button>

            <Button
                type="submit"
                onClick={() => downloadReportExcel(config)}
                disabled={!hasData}
            >
                <FileSpreadsheet className="mr-2 size-4" />
                Download Excel
            </Button>
        </div>
    );
}
