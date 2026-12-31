import { z } from "zod";

export const studentExcelSchema = z.object({
    year: z.string().min(1, "Please select an academic year."),
    version: z.string().min(1, "Please select a Version."),
    shift: z.string().min(1, "Please select a shift."),
    class: z.string().min(1, "Please select a class."),
    section: z.string().min(1, "Please select a section."),
    group: z.string().min(1, "Please select a group."),
    sendSms: z.boolean(),
    autoId: z.boolean(),
    file: z.instanceof(File, {
        message: "Please select an Excel file.",
    }),
});

// Inferred form type
export type StudentExcelFormValues = z.infer<typeof studentExcelSchema>;