import type jsPDF from "jspdf";

export function addPdfFooter(
    pdf: jsPDF,
    pageNumber: number,
    totalPages: number
) {
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const footerY = pageHeight - 8;

    const currentDate = new Date().toLocaleDateString("en-GB");

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(8);
    pdf.setTextColor(100, 116, 139);

    pdf.text("Powered by Wellmax IT Limited", 12, footerY);

    pdf.text(
        `Page ${pageNumber} of ${totalPages}`,
        pageWidth / 2,
        footerY,
        { align: "center" }
    );

    pdf.text(
        `Print Date: ${currentDate}`,
        pageWidth - 12,
        footerY,
        { align: "right" }
    );
}