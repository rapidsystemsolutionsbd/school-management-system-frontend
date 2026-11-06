import { ILedgerSetupSchemaForm } from "./ledger-setup.schema";

export interface ILedgerSetupSchema
    extends Omit<ILedgerSetupSchemaForm, "sl"> {
    id: string;
    sl: number;
    createdAt?: string;
    updatedAt?: string;
}