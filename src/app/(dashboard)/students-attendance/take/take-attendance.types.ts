import type { z } from "zod";

import type {
    attendanceFilterSchema,
    attendanceStatusSchema,
    takeAttendanceSchema,
} from "./take-attendance.schema";

export type IAttendanceFilterForm = z.infer<
    typeof attendanceFilterSchema
>;

export type AttendanceStatus = z.infer<
    typeof attendanceStatusSchema
>;

export type ITakeAttendanceForm = z.infer<
    typeof takeAttendanceSchema
>;

export interface IAttendanceStudent {
    id: string;
    studentId: string;
    admissionNo: string;
    studentName: string;
    fatherName: string;
    roll: number;
    sectionId: string;
    className: string;
    sectionName: string;
}

export interface IAttendanceRecord {
    studentId: string;
    status: AttendanceStatus;
    remarks?: string;
}

export interface IAttendanceOption {
    id: string;
    name: string;
    isActive?: boolean;
}

export interface ITakeAttendance extends ITakeAttendanceForm {
    id: string;
    createdAt: string;
    updatedAt?: string;
}