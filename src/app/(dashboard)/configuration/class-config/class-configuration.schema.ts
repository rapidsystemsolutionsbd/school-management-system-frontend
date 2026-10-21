
import { z } from "zod";

export const classConfigurationSchema = z.object({
    className: z
        .string()
        .trim()
        .min(1, "Class name is required.")
        .max(50, "Class name cannot exceed 50 characters."),

    sl: z
        .string()
        .trim()
        .min(1, "Serial number is required.")
        .regex(/^[1-9]\d*$/, "Enter a valid positive serial number."),

    isActive: z.boolean(),
});

export type ClassConfigurationFormValues = z.infer<
    typeof classConfigurationSchema
>;
