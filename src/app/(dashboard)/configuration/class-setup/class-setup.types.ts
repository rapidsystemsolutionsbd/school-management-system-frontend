
import type { ClassSetupFormValues } from "./class-setup.schema";

export type IClassSetupForm = ClassSetupFormValues;

export interface IClassSetup extends Omit<IClassSetupForm, "sl"> {
    id: string;
    sl: number;
    createdAt?: string;
    updatedAt?: string;
}
