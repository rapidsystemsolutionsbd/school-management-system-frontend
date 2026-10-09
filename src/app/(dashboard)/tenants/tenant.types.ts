import type { TenantFormValues } from "./tenant.schema";

export type ITenantForm = TenantFormValues;

export interface ITenant extends ITenantForm {
    id: string;
    createdAt?: string;
    updatedAt?: string;
}
