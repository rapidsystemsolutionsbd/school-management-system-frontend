
import type { ReportConfig } from "@/app/(dashboard)/students/reports/report.types";

const escapeHtml = (value: unknown) =>
    String(value ?? "-").replace(/[&<>"']/g, (char) => {
        const entities: Record<string, string> = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
        };

        return entities[char];
    });

export function printReport<T extends object>(config: ReportConfig<T>) {
    if (!config.data.length) {
        window.alert("There is no data to print.");
        return;
    }

    const printWindow = window.open("", "_blank");

    if (!printWindow) {
        window.alert("Please allow pop-ups to print the report.");
        return;
    }

    const headers = config.columns
        .map(
            (column) =>
                `<th class="border border-slate-300 font-bold px-2 py-2 text-left text-black">${escapeHtml(column.header)}</th>`
        )
        .join("");

    const rows = config.data
        .map(
            (row) => `
                <tr class="break-inside-avoid">
                    ${config.columns
                    .map((column) => {
                        const value = row[column.key as keyof T];

                        const formatted = column.format
                            ? column.format(value, row)
                            : String(value ?? "-");

                        return `
                                <td class="border border-slate-300 px-2 py-2 text-left align-top">
                                    ${escapeHtml(formatted)}
                                </td>
                            `;
                    })
                    .join("")}
                </tr>
            `
        )
        .join("");

    const metadata = (config.metadata ?? [])
        .map(
            (item) => `
                <span>
                    <strong>${escapeHtml(item.label)}:</strong>
                    ${escapeHtml(item.value)}
                </span>
            `
        )
        .join("");

    const logo = config.logoUrl
        ? `<img class="h-20 w-20 object-contain" src="${escapeHtml(config.logoUrl)}" alt="School logo" />`
        : "";

    const watermark = config.logoUrl
        ? `<img class="watermark" src="${escapeHtml(config.logoUrl)}" alt="" />`
        : "";

    printWindow.document.write(`
        <!doctype html>
        <html lang="en">
        <head>
            <meta charset="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>${escapeHtml(config.title)}</title>

            <script src="https://cdn.tailwindcss.com"></script>

            <style>
                @page {
                    size: A4 landscape;
                    margin: 12mm;
                }

                body {
                    font-family: Arial, Helvetica, sans-serif;
                    font-size: 10px;
                    color: #0f172a;
                }

                .watermark {
                    position: fixed;
                    width: 80mm;
                    height: 80mm;
                    object-fit: contain;
                    opacity: 0.1;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    z-index: -1;
                    pointer-events: none;
                }

                @media print {
                    thead {
                        display: table-header-group;
                    }

                    tr {
                        break-inside: avoid;
                    }

                    .print-colors {
                        -webkit-print-color-adjust: exact;
                        print-color-adjust: exact;
                    }
                }
            </style>
        </head>

        <body class="relative m-0 text-slate-900">
            ${watermark}

            <header class="relative mb-4 border-b-2 border-blue-600 px-8 pb-3 text-center">
                ${logo
            ? `<div class="absolute left-0 top-0">${logo}</div>`
            : ""
        }

                <h1 class="m-0 pt-0.5 text-lg font-bold leading-snug text-blue-600">
                    ${escapeHtml(config.schoolName)}
                </h1>

                <p class="mt-1 text-xs leading-relaxed text-slate-500">
                    ${escapeHtml(config.schoolAddress ?? "")}
                </p>

                <h2 class="mb-0 mt-3 text-sm font-bold leading-relaxed text-slate-900">
                    ${escapeHtml(config.title)}
                </h2>
            </header>

            <div class="mb-3 flex flex-wrap justify-between gap-2">
                ${metadata}
            </div>

            <table class="relative w-full border-collapse">
                <thead>
                    <tr class="print-colors">${headers}</tr>
                </thead>

                <tbody>
                    ${rows}
                </tbody>
            </table>

            <footer class="mt-5 border-t border-slate-300 pt-2 text-center text-slate-500">
                ${escapeHtml(config.footerText ?? config.schoolName)}
            </footer>

            <script>
                window.onload = async () => {
                    await Promise.all(
                        Array.from(document.images).map(
                            image => image.decode().catch(() => {})
                        )
                    );

                    window.focus();
                    window.print();
                };
            </script>
        </body>
        </html>
    `);

    printWindow.document.close();
}
