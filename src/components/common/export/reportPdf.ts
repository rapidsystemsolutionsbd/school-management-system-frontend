
import { ReportConfig } from "@/app/(dashboard)/students/reports/report.types";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

async function loadImage(src: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
        const image = new Image();

        image.crossOrigin = "anonymous";

        image.onload = () => resolve(image);
        image.onerror = () =>
            reject(new Error(`Failed to load image: ${src}`));

        image.src = src;
    });
}

function imageToDataUrl(
    image: HTMLImageElement,
    opacity = 1
): string {
    const canvas = document.createElement("canvas");
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;

    const context = canvas.getContext("2d");

    if (!context) {
        throw new Error("Unable to prepare logo.");
    }

    context.globalAlpha = opacity;
    context.drawImage(image, 0, 0);

    return canvas.toDataURL("image/png");
}

export async function downloadReportPdf<T extends object>(
    config: ReportConfig<T>
) {
    if (!config.data.length) {
        window.alert("There is no data to export.");
        return;
    }

    const pdf = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "a4",
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    const logoUrl =
        config.logoUrl ??
        "https://cchs.edu.bd/assets/logo-DR7j1HNk.jpg";

    let logoData: string | undefined;
    let watermarkData: string | undefined;

    try {
        const image = await loadImage(logoUrl);

        logoData = imageToDataUrl(image);
        watermarkData = imageToDataUrl(image, 0.1);
    } catch (error) {
        console.error("PDF logo loading failed:", error);
    }
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(18);
    pdf.setTextColor(37, 99, 235);
    pdf.text(config.schoolName, pageWidth / 2, 14, {
        align: "center",
    });

    if (logoData) {
        pdf.addImage(logoData, "PNG", 12, 7, 20, 20);
    }

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(9);
    pdf.setTextColor(100, 116, 139);

    if (config.schoolAddress) {
        pdf.text(config.schoolAddress, pageWidth / 2, 20, {
            align: "center",
        });
    }

    pdf.setDrawColor(37, 99, 235);
    pdf.line(12, 29, pageWidth - 12, 29);

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(13);
    pdf.setTextColor(15, 23, 42);
    pdf.text(config.title, pageWidth / 2, 37, {
        align: "center",
    });

    const metadata = config.metadata ?? [];
    const metadataY = 45;
    const metadataWidth = (pageWidth - 24) / Math.max(metadata.length, 1);

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(9);

    metadata.forEach((item, index) => {
        const x = 12 + index * metadataWidth;

        pdf.text(
            `${item.label}: ${item.value}`,
            x,
            metadataY,
            { maxWidth: metadataWidth - 3 }
        );
    });

    autoTable(pdf, {
        startY: metadataY + 6,
        head: [
            config.columns.map((column) => column.header),
        ],
        body: config.data.map((row) =>
            config.columns.map((column) => {
                const value = row[column.key as keyof T];

                return column.format
                    ? column.format(value, row)
                    : String(value ?? "-");
            })
        ),
        theme: "grid",
        styles: {
            font: "helvetica",
            fontSize: 8,
            cellPadding: 2.5,
            textColor: [30, 41, 59],
            lineColor: [203, 213, 225],
            lineWidth: 0.15,
            overflow: "linebreak",
        },
        headStyles: {
            fillColor: [37, 99, 235],
            textColor: [255, 255, 255],
            fontStyle: "bold",
        },
        alternateRowStyles: {
            fillColor: [248, 250, 252],
        },
        margin: {
            left: 12,
            right: 12,
            top: 12,
            bottom: 18,
        },



        didDrawPage: (data) => {
            if (watermarkData) {
                pdf.addImage(
                    watermarkData,
                    "PNG",
                    pageWidth / 2 - 40,
                    pageHeight / 2 - 40,
                    80,
                    80
                );
            }

            pdf.setFont("helvetica", "normal");
            pdf.setFontSize(8);
            pdf.setTextColor(100, 116, 139);

            pdf.text(
                config.footerText ?? config.schoolName,
                12,
                pageHeight - 8,
                { maxWidth: pageWidth - 45 }
            );

            pdf.text(
                `Page ${data.pageNumber}`,
                pageWidth - 12,
                pageHeight - 8,
                { align: "right" }
            );
        },
    });

    pdf.save(`${config.fileName}.pdf`);
}