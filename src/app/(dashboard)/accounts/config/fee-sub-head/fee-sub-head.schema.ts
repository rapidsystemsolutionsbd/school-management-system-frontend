import { z } from "zod";

export const feeSubHeadConfigSchema = z.object({
    feeHead: z
        .string()
        .trim()
        .min(1, "Fee Head is required."),

    feeSubHead: z
        .array(
            z.string()
                .trim()
                .min(1, "Fee Sub Head cannot be empty.")
        )
        .min(1, "At least one Fee Sub Head is required."),
});

export type IFeeSubHeadConfigForm = z.infer<
    typeof feeSubHeadConfigSchema
>;