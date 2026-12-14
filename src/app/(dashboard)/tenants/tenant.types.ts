
import type { TenantFormValues } from "./tenant.schema";

export type ITenantForm = TenantFormValues;

export interface ITenant {
    id: string;
    name: string;
    subdomain: string;
    adminEmail: string;
    adminName: string;
    createdAt?: string;
    updatedAt?: string;
}
