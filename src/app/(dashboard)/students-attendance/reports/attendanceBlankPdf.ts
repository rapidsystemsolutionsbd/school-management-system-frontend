import { addPdfFooter } from "@/components/common/export/pdfFooter";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

interface AttendanceBlankSection<T extends object> {
    title: string;
    columns: {
        key: keyof T | string;
        header: string;
    }[];
    data: T[];
}

interface AttendanceBlankPdfConfig<T extends object> {
    schoolName: string;
    schoolAddress: string;
    title: string;
    logoUrl?: string;
    year: string;
    month: string;
    sections: AttendanceBlankSection<T>[];
    action?: "download" | "print";

}

export async function downloadAttendanceBlankPdf<T extends object>(
    config: AttendanceBlankPdfConfig<T>
) {
    if (!config.sections.length) {
        window.alert("No section selected.");
        return;
    }

    const pdf = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "a4",
    });

    const pageWidth = pdf.internal.pageSize.getWidth();

    let logoData: string | undefined;

    if (config.logoUrl) {
        try {
            const image = new Image();
            image.crossOrigin = "anonymous";

            await new Promise<void>((resolve, reject) => {
                image.onload = () => resolve();
                image.onerror = reject;
                image.src = config.logoUrl!;
            });

            const canvas = document.createElement("canvas");
            canvas.width = image.naturalWidth;
            canvas.height = image.naturalHeight;

            const context = canvas.getContext("2d");

            if (context) {
                context.drawImage(image, 0, 0);
                logoData = canvas.toDataURL("image/png");
            }
        } catch (error) {
            console.error("Logo loading failed:", error);
        }
    }


    const columnStyles = Object.fromEntries([
        [0, { cellWidth: 7 }],
        [1, { cellWidth: 22, overflow: "visible" as const }],
        [2, { cellWidth: 28, overflow: "visible" as const }],
        ...Array.from({ length: 31 }, (_, index) => [
            index + 3,
            { cellWidth: 7 },
        ]),
    ]);

    // First pass: Calculate total pages for each section
    const sectionPageCounts = config.sections.map((section) => {
        const tempPdf = new jsPDF({
            orientation: "landscape",
            unit: "mm",
            format: "a4",
        });

        autoTable(tempPdf, {
            head: [section.columns.map((column) => column.header)],

            body: section.data.map((row) =>
                section.columns.map((column) =>
                    String(row[column.key as keyof T] ?? "")
                )
            ),

            startY: 50,
            theme: "grid",
            styles: {
                font: "helvetica",
                fontSize: 8,
                cellPadding: 2.5,
            },
            margin: {
                left: 12,
                right: 12,
                bottom: 15,
            },
        });

        return tempPdf.getNumberOfPages();
    });

    // Second pass: Generate actual PDF
    config.sections.forEach((section, sectionIndex) => {
        if (sectionIndex > 0) {
            pdf.addPage();
        }

        const sectionStartPage = pdf.getNumberOfPages();

        // School header
        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(17);
        pdf.setTextColor(37, 99, 235);

        pdf.text(config.schoolName, pageWidth / 2, 14, {
            align: "center",
        });

        if (logoData) {
            pdf.addImage(logoData, "PNG", 12, 7, 20, 20);
        }

        // School address
        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(9);
        pdf.setTextColor(100, 116, 139);

        pdf.text(config.schoolAddress, pageWidth / 2, 20, {
            align: "center",
        });

        // Header divider
        pdf.setDrawColor(37, 99, 235);
        pdf.line(12, 29, pageWidth - 12, 29);

        // Report title
        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(13);
        pdf.setTextColor(15, 23, 42);

        pdf.text(config.title, pageWidth / 2, 37, {
            align: "center",
        });

        // Academic information
        pdf.setFontSize(11);

        pdf.text(
            `Academic Year: ${config.year}     ${section.title}     Month: ${config.month}`,
            pageWidth / 2,
            46,
            { align: "center" }
        );

        // Attendance table
        autoTable(pdf, {
            startY: 50,

            head: [
                section.columns.map((column) => column.header),
            ],

            body: section.data.map((row) =>
                section.columns.map((column) => {
                    const value = row[column.key as keyof T];
                    return String(value ?? "");
                })
            ),

            theme: "grid",

            styles: {
                font: "helvetica",
                fontSize: 8,
                cellPadding: 1.5,
                textColor: [30, 41, 59],
                lineColor: [203, 213, 225],
                lineWidth: 0.15,
            },

            columnStyles,
            didParseCell: (data) => {
                if (data.section === "head") {
                    data.cell.styles.fillColor = [255, 255, 255];
                    data.cell.styles.textColor = [0, 0, 0];
                    return;
                }

                if (data.section === "body") {
                    data.cell.styles.fillColor =
                        data.row.index % 2 === 0
                            ? [235, 235, 235] // Light gray
                            : [255, 255, 255]; // White

                    data.cell.styles.textColor = [0, 0, 0];
                }
            },

            headStyles: {
                fillColor: [255, 255, 255],
                textColor: [0, 0, 0],
                fontStyle: "bold",
            },

            margin: {
                left: 12,
                right: 12,
                bottom: 15,
            },
        });

        // Footer on every page belonging to this section
        const sectionTotalPages = sectionPageCounts[sectionIndex];

        for (let page = 0; page < sectionTotalPages; page++) {
            pdf.setPage(sectionStartPage + page);
            addPdfFooter(pdf, page + 1, sectionTotalPages);

        }
    });

    if (config.action === "print") {
        const pdfBlob = pdf.output("blob");
        const pdfUrl = URL.createObjectURL(pdfBlob);

        const printWindow = window.open(pdfUrl);

        if (printWindow) {
            printWindow.onload = () => {
                printWindow.focus();
                printWindow.print();
            };
        } else {
            URL.revokeObjectURL(pdfUrl);
            window.alert("Please allow pop-ups to print the PDF.");
        }
    } else {
        pdf.save(
            `attendance-blank-sheet-${config.year}-${config.month}.pdf`
        );
    }
}