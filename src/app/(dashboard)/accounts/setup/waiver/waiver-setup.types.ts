import { IWaiverSetupForm } from "./waiver-setup.schema";

export interface IWaiverSetup
    extends Omit<IWaiverSetupForm, "sl"> {
    id: string;
    sl: number;
    createdAt?: string;
    updatedAt?: string;
}