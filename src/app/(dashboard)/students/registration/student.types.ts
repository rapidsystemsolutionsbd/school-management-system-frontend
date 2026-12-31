export type StudentIdMode = "auto" | "custom";

export interface IStudentPayload {
    roll: string;
    studentId?: string;
    name: string;
    gender: "Male" | "Female" | string;
    religion: "Islam" | "Hinduism" | "Christianity" | "Buddhism" | string;
    fatherName: string;
    motherName: string;
    mobile: string;
    selected: boolean;
}

export interface ICreateBulkStudentRequest {
    year: string;
    version: string;
    shift: string;
    class: string;
    section: string;
    group: string;
    sendSms: boolean;
    autoId: boolean;
    students: IStudentPayload[];
}

export interface ICreatedStudent {
    id: string;
    admissionId: string;
    admissionNo: string;
    studentId: string;
    roll: string;
    name: string;
}

export interface ICreateStudentResponse {
    count: number;
    smsSent: number;
}