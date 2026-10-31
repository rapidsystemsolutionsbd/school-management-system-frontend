import { IWaiverSetupSchemaForm } from "./waiver-setup.schema";

export interface IWaiverSetupSchema
    extends Omit<IWaiverSetupSchemaForm, "sl"> {
    id: string;
    sl: number;
    createdAt?: string;
    updatedAt?: string;
}