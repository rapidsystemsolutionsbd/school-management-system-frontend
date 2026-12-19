
import * as XLSX from "xlsx";
import ExcelJS from "exceljs";
import type { ChangeEvent } from "react";
import type {
    UseFieldArrayReplace,
    UseFormReturn,
} from "react-hook-form";


import type {
    IStudentForm,
    IStudentRowForm,
    StudentIdMode,
} from "./student.types";
import { genderOptions, religionOptions } from "@/features/students/student.constants";
import { ISetupOption } from "../../configuration/class-config/class-configuration.types";

interface ImportExcelOptions {
    event: ChangeEvent<HTMLInputElement>;
    replace: UseFieldArrayReplace<IStudentForm, "students">;
    form: UseFormReturn<IStudentForm>;
    mode: StudentIdMode;
}

export const handleDownloadSample = async (
    mode: StudentIdMode = "custom"
) => {
    const isAutoMode = mode === "auto";

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Students");

    worksheet.columns = [
        { header: "Roll", key: "roll", width: 12 },
        ...(isAutoMode
            ? []
            : [{ header: "Student ID", key: "studentId", width: 18 }]),
        { header: "Student Name", key: "name", width: 26 },
        { header: "Gender", key: "gender", width: 16 },
        { header: "Religion", key: "religion", width: 18 },
        { header: "Father Name", key: "fatherName", width: 26 },
        { header: "Mother Name", key: "motherName", width: 26 },
        { header: "Mobile No.", key: "mobile", width: 20 },
    ];

    worksheet.getRow(1).font = { bold: true };
    worksheet.views = [{ state: "frozen", ySplit: 1 }];

    const genderLabels = genderOptions.map(
        (option) => option.name
    );
    const religionLabels = religionOptions.map(
        (option) => option.name
    );

    // Column positions differ depending on whether Student ID is included.
    const columns = isAutoMode
        ? {
            roll: "A",
            name: "B",
            gender: "C",
            religion: "D",
            fatherName: "E",
            motherName: "F",
            mobile: "G",
        }
        : {
            roll: "A",
            studentId: "B",
            name: "C",
            gender: "D",
            religion: "E",
            fatherName: "F",
            motherName: "G",
            mobile: "H",
        };

    for (let row = 2; row <= 501; row++) {
        worksheet.getCell(`${columns.roll}${row}`).numFmt = "0";
        worksheet.getCell(`${columns.roll}${row}`).dataValidation = {
            type: "whole",
            operator: "greaterThan",
            formulae: [0],
            allowBlank: true,
            showErrorMessage: true,
            errorStyle: "stop",
            errorTitle: "Invalid Roll",
            error: "Enter a positive whole number.",
        };

        if ("studentId" in columns) {
            worksheet.getCell(`${columns.studentId}${row}`).numFmt = "@";
            worksheet.getCell(
                `${columns.studentId}${row}`
            ).dataValidation = {
                type: "textLength",
                operator: "greaterThan",
                formulae: [0],
                allowBlank: false,
                showErrorMessage: true,
                errorStyle: "stop",
                errorTitle: "Required Field",
                error: "Student ID is required.",
            };
        }

        for (const column of [
            columns.name,
            columns.fatherName,
            columns.motherName,
        ]) {
            worksheet.getCell(`${column}${row}`).dataValidation = {
                type: "textLength",
                operator: "greaterThan",
                formulae: [0],
                allowBlank: false,
                showErrorMessage: true,
                errorStyle: "stop",
                errorTitle: "Required Field",
                error: "This field cannot be empty.",
            };
        }

        worksheet.getCell(`${columns.gender}${row}`).dataValidation = {
            type: "list",
            formulae: [`"${genderLabels.join(",")}"`],
            allowBlank: false,
            showErrorMessage: true,
            errorStyle: "stop",
            errorTitle: "Invalid Gender",
            error: "Select a gender from the dropdown.",
        };

        worksheet.getCell(`${columns.religion}${row}`).dataValidation = {
            type: "list",
            formulae: [`"${religionLabels.join(",")}"`],
            allowBlank: false,
            showErrorMessage: true,
            errorStyle: "stop",
            errorTitle: "Invalid Religion",
            error: "Select a religion from the dropdown.",
        };

        const mobileColumn = columns.mobile;
        const mobileCell = worksheet.getCell(`${mobileColumn}${row}`);
        mobileCell.numFmt = "@";
        mobileCell.dataValidation = {
            type: "custom",
            formulae: [
                `OR(AND(LEN(${mobileColumn}${row})=11,LEFT(${mobileColumn}${row},2)="01",MID(${mobileColumn}${row},3,1)>="3",MID(${mobileColumn}${row},3,1)<="9",IFERROR(ISNUMBER(VALUE(${mobileColumn}${row})),FALSE)),AND(LEN(${mobileColumn}${row})=14,LEFT(${mobileColumn}${row},5)="+8801",MID(${mobileColumn}${row},6,1)>="3",MID(${mobileColumn}${row},6,1)<="9",IFERROR(ISNUMBER(VALUE(RIGHT(${mobileColumn}${row},10))),FALSE)))`,
            ],
            allowBlank: false,
            showErrorMessage: true,
            errorStyle: "stop",
            errorTitle: "Invalid Mobile Number",
            error: "Enter 01XXXXXXXXX or +8801XXXXXXXXX.",
        };
    }

    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = isAutoMode
        ? "auto-student-id-template.xlsx"
        : "custom-student-id-template.xlsx";

    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
};

export const handleImportExcel = async ({
    event,
    replace,
    form,
    mode,
}: ImportExcelOptions) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const isAutoMode = mode === "auto";

    try {
        const buffer = await file.arrayBuffer();
        const workbook = XLSX.read(buffer, { type: "array" });
        const firstSheetName = workbook.SheetNames[0];

        if (!firstSheetName) {
            throw new Error("The Excel file has no worksheet.");
        }

        const worksheet = workbook.Sheets[firstSheetName];

        if (!worksheet) {
            throw new Error("The Excel file has no worksheet.");
        }

        const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(
            worksheet,
            { defval: "", raw: false }
        );

        const normalize = (value: string) =>
            value.toLowerCase().replace(/[^a-z0-9]/g, "");

        const getValue = (
            row: Record<string, unknown>,
            ...headers: string[]
        ) => {
            const expectedHeaders = headers.map(normalize);
            const key = Object.keys(row).find((header) =>
                expectedHeaders.includes(normalize(header))
            );

            return key ? String(row[key] ?? "").trim() : "";
        };

        const matchOption = (
            value: string,
            options: ISetupOption[]
        ) => {
            const normalized = value.trim().toLowerCase();

            if (!normalized) return "";

            const option = options.find(
                (item) =>
                    item.name.toLowerCase() === normalized ||
                    item.name.toLowerCase() === normalized
            );

            return option?.id ?? value;
        };

        const nonEmptyRows = rows.filter((row) =>
            Object.values(row).some(
                (value) => String(value ?? "").trim() !== ""
            )
        );

        const importedStudents: IStudentRowForm[] = nonEmptyRows.map(
            (row) => ({
                roll: getValue(row, "Roll"),
                studentId: isAutoMode
                    ? ""
                    : getValue(row, "Student ID", "StudentId"),
                name: getValue(row, "Student Name", "Name"),
                gender: matchOption(
                    getValue(row, "Gender"),
                    genderOptions
                ),
                religion: matchOption(
                    getValue(row, "Religion"),
                    religionOptions
                ),
                fatherName: getValue(row, "Father Name", "FatherName"),
                motherName: getValue(row, "Mother Name", "MotherName"),
                mobile: getValue(
                    row,
                    "Mobile No.",
                    "Mobile",
                    "Mobile Number"
                ),
                selected: true,
            })
        );

        if (importedStudents.length === 0) {
            window.alert("No student records found in the Excel file.");
            return;
        }

        if (!isAutoMode) {
            const missingIdRows = importedStudents
                .map((student, index) =>
                    student.studentId.trim() ? -1 : index + 1
                )
                .filter((rowNumber) => rowNumber !== -1);

            if (missingIdRows.length > 0) {
                window.alert(
                    `Student ID is required in Custom mode. Missing IDs in imported row(s): ${missingIdRows.join(", ")}.`
                );
                return;
            }
        }

        console.log({ importedStudents })

        replace(importedStudents);
        await form.trigger("students");
        console.log({ importedStudents })


        window.alert(
            `${importedStudents.length} student row(s) imported successfully.`
        );
    } catch (error) {
        console.error("Excel import failed:", error);
        window.alert(
            "Unable to import this Excel file. Please check the file format and headers."
        );
    } finally {
        event.target.value = "";
    }
};
