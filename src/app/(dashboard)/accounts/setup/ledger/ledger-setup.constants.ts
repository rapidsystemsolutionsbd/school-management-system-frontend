import { ILedgerSetupForm } from "./ledger-setup.schema";
import { ILedgerSetup } from "./ledger-setup.types";

export const getLedgerDefaultValues = (
    ledgerItem?: ILedgerSetup | null
): ILedgerSetupForm => ({
    ledgerName: ledgerItem?.ledgerName ?? "",
    sl: ledgerItem ? String(ledgerItem.sl) : "",
    ledgerType: ledgerItem?.ledgerType ?? "income",
    isActive: ledgerItem?.isActive ?? true,
});
