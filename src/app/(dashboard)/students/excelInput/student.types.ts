
import type {
    StudentFormValues,
    IAutoStudentFormValues,
    ICustomStudentFormValues,
} from "./student.schema";

// Form types
export type IStudentForm = StudentFormValues;
export type IAutoStudentForm = IAutoStudentFormValues;
export type ICustomStudentForm = ICustomStudentFormValues;

export type IStudentRowForm = IStudentForm["students"][number];
export type IAutoStudentRowForm = IAutoStudentForm["students"][number];
export type ICustomStudentRowForm = ICustomStudentForm["students"][number];

// Student ID mode
export type StudentIdMode = "auto" | "custom";

// Student entity returned by the backend
export interface IStudent extends IStudentRowForm {
    id: string;
    createdAt?: string;
    updatedAt?: string;
}

// Student selection entity
export interface IStudentSelection extends Omit<IStudentForm, "students"> {
    id: string;
    students: IStudent[];
    createdAt?: string;
    updatedAt?: string;
}

// Auto-generated Student ID payload
// Student ID is omitted because the backend generates it.
export type IAutoStudentRowPayload = Omit<
    IAutoStudentRowForm,
    "studentId"
>;

export interface IAutoStudentSelectionPayload
    extends Omit<IAutoStudentForm, "students"> {
    students: IAutoStudentRowPayload[];
}

// Custom Student ID payload
// Student ID is required and included.
export interface ICustomStudentSelectionPayload
    extends Omit<ICustomStudentForm, "students"> {
    students: ICustomStudentRowForm[];
}
