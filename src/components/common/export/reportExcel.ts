import { ReportConfig } from "@/app/(dashboard)/students/reports/report.types";
import * as XLSX from "xlsx";

export function downloadReportExcel<T extends object>(
    config: ReportConfig<T>
) {
    if (!config.data.length) {
        window.alert("There is no data to export.");
        return;
    }

    const rows = config.data.map((row) =>
        Object.fromEntries(
            config.columns.map((column) => {
                const value = row[column.key as keyof T];

                return [
                    column.header,
                    column.format
                        ? column.format(value, row)
                        : value ?? "",
                ];
            })
        )
    );

    const worksheet = XLSX.utils.json_to_sheet(rows);

    worksheet["!cols"] = config.columns.map((column) => ({
        wch: column.width ?? Math.max(column.header.length + 4, 14),
    }));

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
        workbook,
        worksheet,
        "Report"
    );

    XLSX.writeFile(workbook, `${config.fileName}.xlsx`);
}
