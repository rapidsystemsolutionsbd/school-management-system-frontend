
import type { ShiftSetupFormValues } from "./shift-setup.schema";

export type IShiftSetupForm = ShiftSetupFormValues;

export interface IShiftSetup
    extends Omit<IShiftSetupForm, "sl"> {
    id: string;
    sl: number;
    createdAt?: string;
    updatedAt?: string;
}
