
import ExcelJS from "exceljs";
import {
    bloodGroups,
    genderOptions,
    religionOptions,
} from "@/features/students/student.constants";
import { StudentIdMode } from "../registration/student.types";

export const handleDownloadSample = async (
    mode: StudentIdMode = "custom"
) => {
    const isAutoMode = mode === "auto";

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Students");

    // Required fields
    const requiredColumns = [
        { header: "Roll", key: "roll", width: 12 },
        ...(!isAutoMode
            ? [{ header: "Student ID", key: "studentId", width: 18 }]
            : []),
        { header: "Name", key: "name", width: 26 },
        { header: "Gender", key: "gender", width: 16 },
        { header: "Religion", key: "religion", width: 18 },
        { header: "Father Name", key: "fatherName", width: 26 },
        { header: "Mother Name", key: "motherName", width: 26 },
        { header: "Mobile", key: "mobile", width: 20 },
    ];

    // Optional fields
    const optionalColumns = [
        // Additional Student Information
        { header: "Date of Birth", key: "dob", width: 16 },
        { header: "Blood Group", key: "bloodGroups", width: 15 },
        { header: "Birth Registration Number", key: "brn", width: 25 },
        { header: "Disability or Special Needs", key: "disabilityOrSpecialNeeds", width: 30 },

        // Academic Information
        { header: "Previous School", key: "previousSchool", width: 25 },
        { header: "Previous Class", key: "previousClass", width: 18 },

        // Father's Information
        { header: "Father NID", key: "fatherNid", width: 20 },
        { header: "Father Occupation", key: "fatherOccupation", width: 22 },
        { header: "Father Mobile", key: "fatherMobile", width: 20 },
        { header: "Father Email", key: "fatherEmail", width: 28 },
        { header: "Father Annual Income", key: "fatherAnnualIncome", width: 22 },

        // Mother's Information
        { header: "Mother NID", key: "motherNid", width: 20 },
        { header: "Mother Occupation", key: "motherOccupation", width: 22 },
        { header: "Mother Mobile", key: "motherMobile", width: 20 },
        { header: "Mother Email", key: "motherEmail", width: 28 },

        // Guardian Information
        { header: "Guardian Name", key: "guardianName", width: 25 },
        { header: "Guardian Relationship", key: "guardianRelationship", width: 22 },
        { header: "Guardian Mobile", key: "guardianMobile", width: 20 },
        { header: "Guardian NID", key: "guardianNid", width: 20 },
        { header: "Guardian Occupation", key: "guardianOccupation", width: 22 },

        // Present Address
        { header: "Present Division", key: "presentDivision", width: 20 },
        { header: "Present District", key: "presentDistrict", width: 20 },
        { header: "Present Upazila", key: "presentUpazila", width: 20 },
        { header: "Present Union", key: "presentUnion", width: 20 },
        { header: "Present Post Office", key: "presentPostOffice", width: 22 },
        { header: "Present Village/Road", key: "presentVillageRoad", width: 25 },
        { header: "Present House No", key: "presentHouseNo", width: 18 },

        // Permanent Address
        { header: "Same As Present Address", key: "sameAsPresentAddress", width: 25 },
        { header: "Permanent Division", key: "permanentDivision", width: 20 },
        { header: "Permanent District", key: "permanentDistrict", width: 20 },
        { header: "Permanent Upazila", key: "permanentUpazila", width: 20 },
        { header: "Permanent Union", key: "permanentUnion", width: 20 },
        { header: "Permanent Post Office", key: "permanentPostOffice", width: 22 },
        { header: "Permanent Village/Road", key: "permanentVillageRoad", width: 25 },
        { header: "Permanent House No", key: "permanentHouseNo", width: 18 },

    ];

    worksheet.columns = [
        ...requiredColumns,
        ...optionalColumns,
    ];

    worksheet.getRow(1).font = { bold: true };
    worksheet.getRow(1).alignment = {
        vertical: "middle",
        horizontal: "center",
    };

    worksheet.views = [{ state: "frozen", ySplit: 1 }];

    // Header styling
    worksheet.autoFilter = {
        from: "A1",
        to: `${worksheet.getColumn(worksheet.columnCount).letter}501`,
    };

    const genderLabels = genderOptions.map(option => option.name);
    const religionLabels = religionOptions.map(option => option.name);
    const bloodGroupsLabels = bloodGroups.map(option => option.name);

    const columnIndexes = Object.fromEntries(
        worksheet.columns.map((column, index) => [
            column.key,
            index + 1,
        ])
    );

    const getCell = (key: string, row: number) =>
        worksheet.getCell(row, columnIndexes[key]);

    const getColumnLetter = (key: string) =>
        worksheet.getColumn(columnIndexes[key]).letter;

    // Apply validations for 500 student rows
    for (let row = 2; row <= 501; row++) {

        // Roll
        getCell("roll", row).numFmt = "0";
        getCell("roll", row).dataValidation = {
            type: "whole",
            operator: "greaterThan",
            formulae: [0],
            allowBlank: false,
            showErrorMessage: true,
            errorTitle: "Invalid Roll",
            error: "Enter a positive whole number.",
        };

        // Student ID (custom mode)
        if (!isAutoMode) {
            getCell("studentId", row).numFmt = "@";
            getCell("studentId", row).dataValidation = {
                type: "textLength",
                operator: "greaterThan",
                formulae: [0],
                allowBlank: false,
                showErrorMessage: true,
                errorTitle: "Required Field",
                error: "Student ID is required.",
            };
        }

        // Required text fields
        for (const key of ["name", "fatherName", "motherName"]) {
            getCell(key, row).dataValidation = {
                type: "textLength",
                operator: "greaterThan",
                formulae: [0],
                allowBlank: false,
                showErrorMessage: true,
                errorTitle: "Required Field",
                error: "This field is required.",
            };
        }

        // Gender
        getCell("gender", row).dataValidation = {
            type: "list",
            formulae: [`"${genderLabels.join(",")}"`],
            allowBlank: false,
            showErrorMessage: true,
            errorTitle: "Invalid Gender",
            error: "Select a gender from the dropdown.",
        };

        // Religion
        getCell("religion", row).dataValidation = {
            type: "list",
            formulae: [`"${religionLabels.join(",")}"`],
            allowBlank: false,
            showErrorMessage: true,
            errorTitle: "Invalid Religion",
            error: "Select a religion from the dropdown.",
        };

        // Mobile
        const mobileColumn = getColumnLetter("mobile");
        const mobileCell = getCell("mobile", row);

        mobileCell.numFmt = "@";
        mobileCell.dataValidation = {
            type: "custom",
            formulae: [
                `OR(AND(LEN(${mobileColumn}${row})=11,LEFT(${mobileColumn}${row},2)="01",MID(${mobileColumn}${row},3,1)>="3",MID(${mobileColumn}${row},3,1)<="9",IFERROR(ISNUMBER(VALUE(${mobileColumn}${row})),FALSE)),AND(LEN(${mobileColumn}${row})=14,LEFT(${mobileColumn}${row},5)="+8801",MID(${mobileColumn}${row},6,1)>="3",MID(${mobileColumn}${row},6,1)<="9",IFERROR(ISNUMBER(VALUE(RIGHT(${mobileColumn}${row},10))),FALSE)))`,
            ],
            allowBlank: false,
            showErrorMessage: true,
            errorTitle: "Invalid Mobile Number",
            error: "Enter 01XXXXXXXXX or +8801XXXXXXXXX.",
        };

        // Preserve leading zeros in NID and BRN
        getCell("brn", row).numFmt = "@";
        getCell("fatherNid", row).numFmt = "@";
        getCell("motherNid", row).numFmt = "@";
        getCell("guardianNid", row).numFmt = "@";
        getCell("fatherMobile", row).numFmt = "@";
        getCell("motherMobile", row).numFmt = "@";
        getCell("guardianMobile", row).numFmt = "@";
        // Religion
        getCell("bloodGroups", row).dataValidation = {
            type: "list",
            formulae: [`"${bloodGroupsLabels.join(",")}"`],
            allowBlank: false,
            showErrorMessage: true,
            errorTitle: "Invalid Blood Group",
            error: "Select Blood Group from the dropdown.",
        };
        // Optional boolean dropdowns
        for (const key of [
            "sameAsPresentAddress"
        ]) {
            getCell(key, row).dataValidation = {
                type: "list",
                formulae: ['"TRUE,FALSE"'],
                allowBlank: true,
                showErrorMessage: true,
                error: "Select TRUE or FALSE.",
            };
        }
    }

    // Download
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
