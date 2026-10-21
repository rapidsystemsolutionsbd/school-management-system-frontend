
import type { SectionConfigurationFormValues } from "./section-configuration.schema";

export type ISectionConfigurationForm =
    SectionConfigurationFormValues;

export interface ISectionConfiguration {
    id: string;
    sl: number;
    className: string;
    sectionName: string;
    isActive: boolean;
    createdAt?: string;
    updatedAt?: string;
}

export interface IClassOption {
    label: string;
    value: string;
}
