import { z } from "zod";

export const ledgerSetupSchema = z.object({
    ledgerName: z
        .string()
        .trim()
        .min(1, "Ledger Name is required."),

    sl: z
        .string()
        .trim()
        .min(1, "Serial number is required.")
        .regex(/^[1-9]\d*$/, "Enter a valid positive serial number."),

    ledgerType: z.enum(["cash", "income", "expense"], {
        message: "Please select ledger type.",
    }),
    isActive: z.boolean(),
});

export type ILedgerSetupSchemaForm = z.infer<
    typeof ledgerSetupSchema
>;
