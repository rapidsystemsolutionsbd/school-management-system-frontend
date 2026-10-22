
import { z } from "zod";

export const sectionSetupSchema = z.object({
    sl: z
        .string()
        .trim()
        .min(1, "Serial number is required.")
        .regex(
            /^[1-9]\d*$/,
            "Enter a valid positive serial number."
        ),

    sectionName: z
        .string()
        .trim()
        .min(1, "Section name is required.")
        .max(50, "Section name cannot exceed 50 characters."),

    isActive: z.boolean(),
});

export type SectionSetupFormValues = z.infer<
    typeof sectionSetupSchema
>;
