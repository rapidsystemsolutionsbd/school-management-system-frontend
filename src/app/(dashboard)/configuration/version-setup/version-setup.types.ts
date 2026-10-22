
import type { VersionSetupFormValues } from "./version-setup.schema";

export type IVersionSetupForm = VersionSetupFormValues;

export interface IVersionSetup
    extends Omit<IVersionSetupForm, "sl"> {
    id: string;
    sl: number;
    createdAt?: string;
    updatedAt?: string;
}
