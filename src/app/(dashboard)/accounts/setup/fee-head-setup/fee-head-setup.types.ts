import type { IFeeHeadSetupForm } from "./fee-head-setup.schema";


export interface IFeeHeadSetup
    extends Omit<IFeeHeadSetupForm, "sl"> {
    id: string;
    sl: number;
    createdAt?: string;
    updatedAt?: string;
}