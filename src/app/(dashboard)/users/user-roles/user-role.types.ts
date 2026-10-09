export interface IUserRoleForm {
    userId: string;
    roleId: string;
}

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
