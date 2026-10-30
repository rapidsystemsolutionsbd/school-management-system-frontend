import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

import { addPdfFooter } from "@/components/common/export/pdfFooter";
import { addPdfHeader } from "@/components/common/export/pdfHeader";
import { IMonthlyAttendancePdfConfig, IMonthlyAttendancePdfStudent } from "./attendance.type";


function getMonthNumber(month: string): number {
    const numericMonth = Number(month);

    if (numericMonth >= 1 && numericMonth <= 12) {
        return numericMonth;
    }

    const parsedMonth = new Date(`${month} 1, 2000`).getMonth();

    if (Number.isNaN(parsedMonth)) {
        throw new Error(`Invalid month: ${month}`);
    }

    return parsedMonth + 1;
}

function getMonthName(month: string): string {
    return new Date(
        2000,
        getMonthNumber(month) - 1,
        1,
    ).toLocaleString("en-US", {
        month: "long",
    });
}

function getDaysInMonth(year: number, month: string): number {
    return new Date(year, getMonthNumber(month), 0).getDate();
}

function getAttendanceStatus(
    day: number,
    student: IMonthlyAttendancePdfStudent,
): string {
    if (student.present.includes(day)) return "P";
    if (student.absent.includes(day)) return "A";
    if (student.leave.includes(day)) return "L";

    return "";
}

export async function downloadMonthlyAttendancePdf({
    year,
    month,
    sections,
    action = "download",
}: IMonthlyAttendancePdfConfig): Promise<void> {
    if (sections.length === 0) {
        throw new Error("No attendance data available to export.");
    }

    const pdf = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "a4",
    });

    const pageWidth = pdf.internal.pageSize.getWidth();

    const margin = {
        left: 8,
        right: 8,
        top: 8,
        bottom: 15,
    };

    const daysInMonth = getDaysInMonth(year, month);
    const monthName = getMonthName(month);

    const availableWidth =
        pageWidth - margin.left - margin.right;

    const rollWidth = 10;
    const studentIdWidth = 27;
    const studentNameWidth = 35;

    const identityWidth =
        rollWidth + studentIdWidth + studentNameWidth;

    const summaryWidth = 9 * 3;

    const dateWidth =
        (
            availableWidth -
            identityWidth -
            summaryWidth
        ) / daysInMonth;

    const columnStyles: Record<number, object> = {
        0: { cellWidth: rollWidth },
        1: { cellWidth: studentIdWidth },
        2: { cellWidth: studentNameWidth },
    };

    for (let index = 0; index < daysInMonth; index++) {
        columnStyles[index + 3] = {
            cellWidth: dateWidth,
            halign: "center",
        };
    }

    const summaryStartIndex = daysInMonth + 3;

    columnStyles[summaryStartIndex] = {
        cellWidth: 9,
        halign: "center",
        fontStyle: "bold",
    };

    columnStyles[summaryStartIndex + 1] = {
        cellWidth: 9,
        halign: "center",
        fontStyle: "bold",
    };

    columnStyles[summaryStartIndex + 2] = {
        cellWidth: 9,
        halign: "center",
        fontStyle: "bold",
    };

    // Generate PDF section by section
    for (const [sectionIndex, section] of sections.entries()) {
        if (sectionIndex > 0) {
            pdf.addPage();
        }

        // Reusable School Header
        await addPdfHeader(pdf);

        // Report Title
        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(11);
        pdf.setTextColor(15, 23, 42);

        pdf.text(
            "MONTHLY STUDENT ATTENDANCE REPORT",
            pageWidth / 2,
            33,
            { align: "center" },
        );

        // Academic Information
        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(9);

        pdf.text(
            `Year: ${year}    Month: ${monthName}    Section: ${section.section}`,
            pageWidth / 2,
            39,
            { align: "center" },
        );

        // Table Headers
        const headers = [
            "Roll",
            "Student ID",
            "Student Name",
            ...Array.from(
                { length: daysInMonth },
                (_, index) => String(index + 1),
            ),
            "P",
            "A",
            "L",
        ];

        // Table Rows
        const rows = section.students.map((student) => {
            const dailyAttendance = Array.from(
                { length: daysInMonth },
                (_, index) =>
                    getAttendanceStatus(index + 1, student),
            );

            return [
                student.roll,
                student.studentId,
                student.studentName,
                ...dailyAttendance,
                student.present.length,
                student.absent.length,
                student.leave.length,
            ];
        });

        // Attendance Table
        autoTable(pdf, {
            startY: 43,
            head: [headers],
            body: rows,
            margin,
            tableWidth: availableWidth,
            columnStyles,
            theme: "grid",

            styles: {
                font: "helvetica",
                fontSize: 7,
                cellPadding: 1,
                lineColor: [190, 190, 190],
                lineWidth: 0.1,
                textColor: [0, 0, 0],
                overflow: "ellipsize",
                valign: "middle",
            },

            headStyles: {
                fillColor: [255, 255, 255],
                textColor: [0, 0, 0],
                fontStyle: "bold",
                halign: "center",
                lineWidth: 0.2,
            },

            alternateRowStyles: {
                fillColor: [240, 240, 240],
            },

            didParseCell: (data) => {
                if (data.section === "head") {
                    data.cell.styles.fillColor = [255, 255, 255];
                    data.cell.styles.textColor = [0, 0, 0];
                }

                if (data.section === "body") {
                    data.cell.styles.fillColor =
                        data.row.index % 2 === 0
                            ? [240, 240, 240]
                            : [255, 255, 255];

                    data.cell.styles.textColor = [0, 0, 0];
                }
            },
        });
    }

    // Reusable Footer on Every Page
    const totalPages = pdf.getNumberOfPages();

    for (let page = 1; page <= totalPages; page++) {
        pdf.setPage(page);
        addPdfFooter(pdf, page, totalPages);
    }

    // Download / Print
    const fileName =
        `monthly-attendance-${year}-${monthName.toLowerCase()}.pdf`;

    if (action === "print") {
        const blob = pdf.output("blob");
        const blobUrl = URL.createObjectURL(blob);
        const printWindow = window.open(blobUrl, "_blank");

        if (!printWindow) {
            URL.revokeObjectURL(blobUrl);

            throw new Error(
                "Print window blocked. Please allow pop-ups and try again.",
            );
        }

        printWindow.addEventListener("load", () => {
            printWindow.focus();
            printWindow.print();
        });

        window.setTimeout(() => {
            URL.revokeObjectURL(blobUrl);
        }, 60_000);

        return;
    }

    pdf.save(fileName);
}