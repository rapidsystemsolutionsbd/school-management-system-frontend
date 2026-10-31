import type { IFeeSubHeadSetupSchemaForm } from "./fee-sub-head-setup.schema";

export interface IFeeSubHeadSetupSchema
    extends Omit<IFeeSubHeadSetupSchemaForm, "sl"> {
    id: string;
    sl: number;
    createdAt?: string;
    updatedAt?: string;
}