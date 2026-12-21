
import type {
    IStudentForm,
    IStudentRowForm,
    IAutoStudentForm,
    IAutoStudentRowForm,
} from "./student.types";

// Default values for an individual student row.
export const getStudentRowDefaultValues = (
    roll = ""
): IStudentRowForm => ({
    roll,
    studentId: "",
    name: "",
    gender: "",
    religion: "",
    fatherName: "",
    motherName: "",
    mobile: "",
    selected: true,
});

// Default values for Auto Student ID mode.
// The backend generates the student ID.
export const getAutoStudentRowDefaultValues = (
    roll = ""
): IAutoStudentRowForm => ({
    roll,
    studentId: "",
    name: "",
    gender: "",
    religion: "",
    fatherName: "",
    motherName: "",
    mobile: "",
    selected: true,
});

// Default values for Custom Student ID mode.
// export const getStudentDefaultValues = (): IStudentForm => ({
//     year: "",
//     section: "",
//     class: "",
//     group: "",
//     students: [getStudentRowDefaultValues()],
//     sendSms: false,
// });

// // Default values for Auto Student ID mode.
// export const getAutoStudentDefaultValues = (): IAutoStudentForm => ({
//     year: "",
//     section: "",
//     group: "",
//     class: "",
//     students: [getAutoStudentRowDefaultValues()],
//     sendSms: false,
// });
