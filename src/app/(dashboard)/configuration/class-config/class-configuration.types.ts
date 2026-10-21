import type { ClassConfigurationFormValues } from "./class-configuration.schema";

export type IClassConfigurationForm = ClassConfigurationFormValues;

export interface IClassConfiguration {
    id: string;
    className: string;
    sl: number;
    isActive: boolean;
    createdAt?: string;
    updatedAt?: string;
}