import { z } from "zod";

export const attendanceStatusSchema = z.enum([
    "present",
    "absent",
    "late",
    "leave",
]);

export const takeAttendanceSchema = z.object({
    date: z
        .string()
        .trim()
        .min(1, "Date is required."),

    sectionId: z
        .string()
        .trim()
        .min(1, "Please select a section."),

    periodId: z
        .string()
        .trim()
        .min(1, "Please select a period."),

    attendances: z
        .array(
            z.object({
                studentId: z
                    .string()
                    .trim()
                    .min(1, "Student is required."),

                status: attendanceStatusSchema,

                remarks: z
                    .string()
                    .trim()
                    .max(250, "Remarks cannot exceed 250 characters.")
                    .optional(),
            })
        )
        .min(1, "At least one student attendance is required."),
});

export const attendanceFilterSchema = z.object({
    date: z.string().trim().min(1, "Date is required."),

    sectionId: z.string().trim().min(1, "Please select a section."),

    periodId: z.string().trim().min(1, "Please select a period."),
});