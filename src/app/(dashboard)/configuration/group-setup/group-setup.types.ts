
import type { GroupSetupFormValues } from "./group-setup.schema";

export type IGroupSetupForm = GroupSetupFormValues;

export interface IGroupSetup
    extends Omit<IGroupSetupForm, "sl"> {
    id: string;
    sl: number;
    createdAt?: string;
    updatedAt?: string;
}
