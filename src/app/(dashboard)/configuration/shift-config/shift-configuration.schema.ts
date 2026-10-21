
import { z } from "zod";

export const shiftConfigurationSchema = z.object({
    shiftName: z
        .string()
        .trim()
        .min(1, "Shift name is required.")
        .max(50, "Shift name cannot exceed 50 characters."),

    sl: z
        .string()
        .trim()
        .min(1, "Serial number is required.")
        .regex(/^[1-9]\d*$/, "Enter a valid positive serial number."),

    isActive: z.boolean(),
});

export type ShiftConfigurationFormValues = z.infer<
    typeof shiftConfigurationSchema
>;
