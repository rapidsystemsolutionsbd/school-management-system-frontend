
import type { GroupConfigurationFormValues } from "./group-configuration.schema";

export type IGroupConfigurationForm = GroupConfigurationFormValues;

export interface IGroupOption {
    id: string;
    name: string;
}

export interface IGroupConfiguration extends IGroupConfigurationForm {
    id: string;
    createdAt?: string;
    updatedAt?: string;
}
