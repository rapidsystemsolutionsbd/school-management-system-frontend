
import type { ClassConfigurationFormValues } from "./class-configuration.schema";

export type IClassConfigurationForm = ClassConfigurationFormValues;

export interface ISetupOption {
    id: string;
    name: string;
    isActive?: boolean;
}

export interface IClassConfiguration extends IClassConfigurationForm {
    id: string;
    createdAt?: string;
    updatedAt?: string;
    className: string
    sectionName: string
    shiftName: string
    versionName: string

}

