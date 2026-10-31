
import { z } from "zod";

export const feeSubHeadConfigSchema = z.object({
    feeHead: z
        .string()
        .trim()
        .min(1, "Fee Head is required."),

    feeSubHead: z
        .array(z.string())
        .min(1, "Select at least one Fee Sub Head ID."),
});

export type IFeeSubHeadConfigSchemaForm = z.infer<
    typeof feeSubHeadConfigSchema
>;