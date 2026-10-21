
import { ShiftConfigurationFormValues } from "./shift-configuration.schema";

export type IShiftConfigurationForm = ShiftConfigurationFormValues;

export interface IShiftConfiguration {
    id: string;
    shiftName: string;
    sl: number;
    isActive: boolean;
    createdAt?: string;
    updatedAt?: string;
}