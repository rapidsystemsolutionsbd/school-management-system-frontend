import type { RoleFormValues } from "./role.schema";

export type IRoleForm = RoleFormValues;

export interface IRole extends IRoleForm {
    id: string;
    tenantId: string | null;
    createdAt?: string;
    updatedAt?: string;
}

export interface RoleListResponse {
    items: IRole[];
    total: number;
    page: number;
    pageSize: number;
}
