
import type {
    IStudentForm,
    IStudentRowForm,
    IAutoStudentForm,
    IAutoStudentRowForm,
} from "./student.types";

export const studentYearOptions = [
    { value: "2025", label: "2025" },
    { value: "2026", label: "2026" },
    { value: "2027", label: "2027" },
];

export const studentSectionOptions = [
    { value: "section-1", label: "Six-Day-Payra" },
    { value: "section-2", label: "Doyel" },
    { value: "section-3", label: "Tiya" },
    { value: "section-4", label: "Moyna" },
];

export const studentGroupOptions = [
    { value: "general", label: "General" },
    { value: "science", label: "Science" },
    { value: "humanities", label: "Humanities" },
    { value: "business", label: "Business Studies" },
];

export const studentGenderOptions = [
    { value: "male", label: "Male" },
    { value: "female", label: "Female" },
    { value: "other", label: "Other" },
];

export const studentReligionOptions = [
    { value: "islam", label: "Islam" },
    { value: "hinduism", label: "Hinduism" },
    { value: "buddhism", label: "Buddhism" },
    { value: "christianity", label: "Christianity" },
    { value: "other", label: "Other" },
];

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
export const getStudentDefaultValues = (): IStudentForm => ({
    year: "",
    section: "",
    group: "",
    students: [getStudentRowDefaultValues()],
    sendSms: false,
});

// Default values for Auto Student ID mode.
export const getAutoStudentDefaultValues = (): IAutoStudentForm => ({
    year: "",
    section: "",
    group: "",
    students: [getAutoStudentRowDefaultValues()],
    sendSms: false,
});
