import { z } from "zod";

export const feeSubHeadSetupSchema = z.object({
    feeSubHeadName: z
        .string()
        .trim()
        .min(1, "Fee Sub Head Name is required."),

    sl: z
        .string()
        .trim()
        .min(1, "Serial number is required.")
        .regex(/^[1-9]\d*$/, "Enter a valid positive serial number."),

    isActive: z.boolean(),
});

export type IFeeSubHeadSetupSchemaForm = z.infer<
    typeof feeSubHeadSetupSchema
>;
