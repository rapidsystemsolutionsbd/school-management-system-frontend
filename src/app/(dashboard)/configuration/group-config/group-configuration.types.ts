import { GroupConfigurationFormValues } from "./group-configuration.schema";

export type IGroupConfigurationForm = GroupConfigurationFormValues;

export interface IGroupConfiguration {
    id: string;
    groupName: string;
    sl: number;
    isActive: boolean;
    createdAt?: string;
    updatedAt?: string;
}