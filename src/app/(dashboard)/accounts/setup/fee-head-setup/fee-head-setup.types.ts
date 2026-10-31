import type { IFeeHeadSetupSchemaForm } from "./fee-head-setup.schema";

export interface IFeeHeadSetupSchema
    extends Omit<IFeeHeadSetupSchemaForm, "sl"> {
    id: string;
    sl: number;
    createdAt?: string;
    updatedAt?: string;
}