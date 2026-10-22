
import type { YearSetupFormValues } from "./year-setup.schema";

export type IYearSetupForm = YearSetupFormValues;

export interface IYearSetup
    extends Omit<IYearSetupForm, "sl"> {
    id: string;
    sl: number;
    createdAt?: string;
    updatedAt?: string;
}
