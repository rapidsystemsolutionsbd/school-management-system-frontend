import { IFeeSubHeadSetupForm } from "./fee-sub-head-setup.schema";


export interface IFeeSubHeadSetup
    extends Omit<IFeeSubHeadSetupForm, "sl"> {
    id: string;
    sl: number;
    createdAt?: string;
    updatedAt?: string;
}