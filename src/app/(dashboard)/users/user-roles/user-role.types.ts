import type { UserRoleFormValues } from "./user-role.schema";

export type IUserRoleForm = UserRoleFormValues;

export interface IUserRole extends IUserRoleForm {
    id: string;
    assignedAt?: string;
}

export interface IUserRoleListResponse {
    items: IUserRole[];
    total: number;
    page: number;
    pageSize: number;
}
