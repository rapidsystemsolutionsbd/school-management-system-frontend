
import type { TenantFormValues } from "./tenant.schema";

export type ITenantForm = TenantFormValues;

export interface ITenant {
    id: string;
    name: string;
    subdomain: string;
    adminName: string;
    adminEmail: string | null;

    email: string | null;
    phone: string | null;

    customDomain: string | null;
    eiin: string | null;
    instituteHeadName: string | null;
    instituteHeadSign: string | null;
    location: string | null;
    logo: string | null;
    website: string | null;

    isActive: boolean;
    isSuspended: boolean;

    maxStudents: number;
    maxUsers: number;
    plan: string;

    createdAt: string;
}