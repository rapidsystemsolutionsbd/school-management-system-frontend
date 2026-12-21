import { ILedgerSetupForm } from "./ledger-setup.schema";

export interface ILedgerSetup
    extends Omit<ILedgerSetupForm, "sl"> {
    id: string;
    sl: number;
    createdAt?: string;
    updatedAt?: string;
}