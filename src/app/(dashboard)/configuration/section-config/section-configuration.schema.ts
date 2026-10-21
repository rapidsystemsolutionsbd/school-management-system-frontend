
import { z } from "zod";

export const sectionConfigurationSchema = z.object({
    sl: z
        .string()
        .trim()
        .min(1, "Serial number is required.")
        .regex(
            /^[1-9]\d*$/,
            "Enter a valid positive serial number."
        ),

    className: z
        .string()
        .min(1, "Please select a class."),

    sectionName: z
        .string()
        .trim()
        .min(1, "Section name is required.")
        .max(50, "Section name cannot exceed 50 characters."),

    isActive: z.boolean(),
});

export type SectionConfigurationFormValues = z.infer<
    typeof sectionConfigurationSchema
>;
