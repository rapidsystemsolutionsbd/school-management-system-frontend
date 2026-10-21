
import { VersionConfigurationFormValues } from "./version-configuration.schema";

export type IVersionConfigurationForm = VersionConfigurationFormValues;

export interface IVersionConfiguration {
    id: string;
    versionName: string;
    sl: number;
    isActive: boolean;
    createdAt?: string;
    updatedAt?: string;
}