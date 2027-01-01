
import { ReportConfig } from "@/app/(dashboard)/students/reports/report.types";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

async function registerHelveticaCompressed(pdf: jsPDF) {
    const loadFont = async (url: string) => {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`Failed to load font: ${url}`);
        }

        const buffer = await response.arrayBuffer();
        const bytes = new Uint8Array(buffer);

        let binary = "";

        bytes.forEach((byte) => {
            binary += String.fromCharCode(byte);
        });

        return btoa(binary);
    };

    const regular = await loadFont(
        "/fonts/HelveticaCompressed.ttf"
    );

    const bold = await loadFont(
        "/fonts/HelveticaCompressed-Bold.ttf"
    );

    pdf.addFileToVFS("HelveticaCompressed.ttf", regular);
    pdf.addFont(
        "HelveticaCompressed.ttf",
        "HelveticaCompressed",
        "normal"
    );

    pdf.addFileToVFS("HelveticaCompressed-Bold.ttf", bold);
    pdf.addFont(
        "HelveticaCompressed-Bold.ttf",
        "HelveticaCompressed",
        "bold"
    );
}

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

    await registerHelveticaCompressed(pdf);
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    const logoUrl = config.logoUrl ?? "https://cchs.edu.bd/assets/logo-DR7j1HNk.jpg";

    let logoData: string | undefined;
    let watermarkData: string | undefined;

    try {
        const image = await loadImage(logoUrl);

        logoData = imageToDataUrl(image);
        watermarkData = imageToDataUrl(image, 0.1);
    } catch (error) {
        console.error("PDF logo loading failed:", error);
    }
    // pdf.setFont("HelveticaCompressed", "normal");
    // pdf.setFontSize(18);
    // pdf.setTextColor(37, 99, 235);
    pdf.setFont("HelveticaCompressed", "normal");
    pdf.setFontSize(20);
    pdf.setTextColor(37, 99, 235);
    pdf.text(config.schoolName, pageWidth / 2, 14, {
        align: "center",
    });

    if (logoData) {
        pdf.addImage(logoData, "PNG", 12, 7, 20, 20);
    }

    pdf.setFont("HelveticaCompressed", "normal");
    pdf.setFontSize(13);
    pdf.setTextColor(15, 23, 42);

    if (config.schoolAddress) {
        pdf.text(config.schoolAddress, pageWidth / 2, 19, {
            align: "center",
        });
    }

    pdf.setFont("HelveticaCompressed");
    pdf.setFontSize(15);
    pdf.setTextColor(15, 23, 42);
    pdf.text(config.title, pageWidth / 2, 25, {
        align: "center",
    });

    pdf.setDrawColor(37, 99, 235);
    pdf.line(12, 27, pageWidth - 12, 27);

    const metadata = config.metadata ?? [];
    const metadataY = 30;

    let tableStartY = metadataY;

    if (metadata.length > 0) {
        autoTable(pdf, {
            head: [
                metadata.map((item) => item.label),
            ],
            body: [
                metadata.map((item) => String(item.value ?? "-")),
            ],
            startY: metadataY,
            margin: { left: 12, right: 12 },
            theme: "grid",
            styles: {
                font: "helvetica",
                fontSize: 12,
                cellPadding: 1,
                halign: "center",
                valign: "middle",
                lineColor: [200, 200, 200],
                lineWidth: 0.2,
            },
            headStyles: {
                fontStyle: "bold",
                fillColor: [240, 240, 240],
                textColor: [30, 30, 30],
            },
            bodyStyles: {
                textColor: [50, 50, 50],
            },
        });

        tableStartY =
            (pdf as jsPDF & { lastAutoTable: { finalY: number } })
                .lastAutoTable.finalY + 5;
    }

    function drawFooter(
        pdf: jsPDF,
        pageWidth: number,
        pageHeight: number,
        watermarkData?: string
    ) {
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
        pdf.setFontSize(10);
        pdf.setTextColor(100, 116, 139);

        // Footer separator
        pdf.setDrawColor(37, 99, 235);
        pdf.setLineWidth(0.3);

        pdf.line(
            12,
            pageHeight - 14,
            pageWidth - 12,
            pageHeight - 14
        );

        // Footer branding
        pdf.text(
            "Powered By Ediniq.com",
            12,
            pageHeight - 8
        );
    }

    autoTable(pdf, {
        startY: tableStartY,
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
            fontSize: 12,
            cellPadding: 1.5,
            textColor: [30, 41, 59],
            lineColor: [203, 213, 225],
            lineWidth: 0.15,
            overflow: "linebreak",
        },
        headStyles: {
            fillColor: [240, 240, 240],
            textColor: [30, 30, 30],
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


        didDrawPage: () => {
            drawFooter(
                pdf,
                pageWidth,
                pageHeight,
                watermarkData
            );
        },
    });
    // Generate total page count after all tables
    const totalPages = pdf.getNumberOfPages();

    // Add page numbers to every page
    for (let page = 1; page <= totalPages; page++) {
        pdf.setPage(page);

        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(10);
        pdf.setTextColor(100, 116, 139);

        pdf.text(
            `Page ${page} of ${totalPages}`,
            pageWidth - 12,
            pageHeight - 8,
            { align: "right" }
        );
    }

    // Download PDF
    pdf.save(`${config.fileName}.pdf`);
}