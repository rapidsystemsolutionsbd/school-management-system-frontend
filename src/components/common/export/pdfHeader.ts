import jsPDF from "jspdf";

export async function addPdfHeader(pdf: jsPDF): Promise<void> {
    const pageWidth = pdf.internal.pageSize.getWidth();

    const school = {
        schoolName: "Central Coronation School and College",
        address: "Duptara, Araihazar, Narayanganj",
    };

    // School Logo
    try {
        const image = new Image();
        image.crossOrigin = "anonymous";
        image.src = "/logo.jpg";

        await new Promise<void>((resolve, reject) => {
            image.onload = () => resolve();
            image.onerror = reject;
        });

        pdf.addImage(image, "JPEG", 12, 7, 20, 20);
    } catch (error) {
        console.error("School logo loading failed:", error);
    }

    // School Name
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(17);
    pdf.setTextColor(37, 99, 235);

    pdf.text(school.schoolName, pageWidth / 2, 14, {
        align: "center",
    });

    // School Address
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(9);
    pdf.setTextColor(100, 116, 139);

    pdf.text(school.address, pageWidth / 2, 20, {
        align: "center",
    });

    // Divider
    pdf.setDrawColor(37, 99, 235);
    pdf.line(12, 29, pageWidth - 12, 29);
}