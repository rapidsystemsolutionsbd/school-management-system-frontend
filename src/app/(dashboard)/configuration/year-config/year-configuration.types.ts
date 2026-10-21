import { YearConfigurationFormValues } from "./year-configuration.schema";

export type IYearConfigurationForm = YearConfigurationFormValues;

export interface IYearConfiguration {
    id: string;
    yearName: string;
    sl: number;
    isActive: boolean;
    createdAt?: string;
    updatedAt?: string;
}