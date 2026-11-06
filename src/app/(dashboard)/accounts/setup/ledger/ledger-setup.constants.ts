import { ILedgerSetupSchemaForm } from "./ledger-setup.schema";
import { ILedgerSetupSchema } from "./ledger-setup.types";

export const getLedgerDefaultValues = (
    ledgerItem?: ILedgerSetupSchema | null
): ILedgerSetupSchemaForm => ({
    ledgerName: ledgerItem?.ledgerName ?? "",
    sl: ledgerItem ? String(ledgerItem.sl) : "",
    ledgerType: ledgerItem?.ledgerType ?? "income",
    isActive: ledgerItem?.isActive ?? true,
});
