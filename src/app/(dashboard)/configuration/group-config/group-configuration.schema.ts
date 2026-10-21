import { z } from "zod";

export const groupConfigurationSchema = z.object({
    groupName: z
        .string()
        .trim()
        .min(1, "Group name is required.")
        .max(50, "Group name cannot exceed 50 characters."),

    sl: z
        .string()
        .trim()
        .min(1, "Serial number is required.")
        .regex(/^[1-9]\d*$/, "Enter a valid positive serial number."),

    isActive: z.boolean(),
});

export type GroupConfigurationFormValues = z.infer<
    typeof groupConfigurationSchema
>;