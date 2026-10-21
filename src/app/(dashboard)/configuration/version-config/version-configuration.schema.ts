import { z } from "zod";

export const versionConfigurationSchema = z.object({
    versionName: z
        .string()
        .trim()
        .min(1, "Version name is required.")
        .max(50, "Version name cannot exceed 50 characters."),

    sl: z
        .string()
        .trim()
        .min(1, "Serial number is required.")
        .regex(/^[1-9]\d*$/, "Enter a valid positive serial number."),

    isActive: z.boolean(),
});

export type VersionConfigurationFormValues = z.infer<
    typeof versionConfigurationSchema
>;