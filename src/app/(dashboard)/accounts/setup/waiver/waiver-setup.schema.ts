import { z } from "zod";

export const waiverSetupSchema = z.object({
    waiverName: z
        .string()
        .trim()
        .min(1, "Waiver Name is required."),

    sl: z
        .string()
        .trim()
        .min(1, "Serial number is required.")
        .regex(/^[1-9]\d*$/, "Enter a valid positive serial number."),

    isActive: z.boolean(),
});

export type IWaiverSetupSchemaForm = z.infer<
    typeof waiverSetupSchema
>;
