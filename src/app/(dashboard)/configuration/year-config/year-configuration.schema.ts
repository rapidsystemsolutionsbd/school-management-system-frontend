import { z } from "zod";

export const yearConfigurationSchema = z.object({
    yearName: z
        .string()
        .trim()
        .min(1, "Year is required.")
        .regex(/^\d{4}$/, "Enter a valid 4-digit year."),

    sl: z
        .string()
        .trim()
        .min(1, "Serial number is required.")
        .regex(/^[1-9]\d*$/, "Enter a valid positive serial number."),

    isActive: z.boolean(),
});

export type YearConfigurationFormValues = z.infer<
    typeof yearConfigurationSchema
>;