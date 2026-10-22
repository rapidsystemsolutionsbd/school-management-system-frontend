
import { z } from "zod";

export const classConfigurationSchema = z.object({
    classId: z.string().min(1, "Please select a class."),
    versionId: z.string().min(1, "Please select a version."),
    shiftId: z.string().min(1, "Please select a shift."),
    sectionId: z.string().min(1, "Please select a section."),

    roomNumber: z
        .string()
        .trim()
        .max(50, "Room number cannot exceed 50 characters."),

    isActive: z.boolean(),
});

export type ClassConfigurationFormValues = z.infer<
    typeof classConfigurationSchema
>;
