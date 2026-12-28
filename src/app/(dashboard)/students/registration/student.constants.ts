import { ICreateBulkStudentRequest, IStudentPayload } from "./student.types";

// Default values for an individual student row.
export const getStudentRowDefaultValues = (
    roll = ""
): IStudentPayload => ({
    roll,
    studentId: "",
    name: "",
    gender: "",
    religion: "",
    fatherName: "",
    motherName: "",
    mobile: "",
    selected: false
});

// Default values for Custom Student ID mode.
export const getStudentDefaultValues = (): ICreateBulkStudentRequest => ({
    year: "",
    version: "",
    shift: "",
    section: "",
    class: "",
    group: "",
    students: [getStudentRowDefaultValues()],
    sendSms: false,
    autoId: false,
});

