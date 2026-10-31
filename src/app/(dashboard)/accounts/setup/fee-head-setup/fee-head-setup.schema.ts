import { z } from "zod";

export const feeHeadSetupSchema = z.object({
    feeHeadName: z
        .string()
        .trim()
        .min(1, "Fee Head Name is required."),

    sl: z
        .string()
        .trim()
        .min(1, "Serial number is required.")
        .regex(/^[1-9]\d*$/, "Enter a valid positive serial number."),

    isActive: z.boolean(),
});

export type IFeeHeadSetupSchemaForm = z.infer<
    typeof feeHeadSetupSchema
>;
