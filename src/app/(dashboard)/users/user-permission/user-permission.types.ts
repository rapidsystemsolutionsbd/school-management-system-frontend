export interface IUserPermissionForm {
    userId: string;
    permissionId: string;
}

export interface IGrantUserPermissionRequest extends IUserPermissionForm {
    grantedBy: string;
}

export interface IUserPermission extends IGrantUserPermissionRequest {
    id: string;
    grantedAt?: string;
}

export interface IUserPermissionListResponse {
    items: IUserPermission[];
    total: number;
    page: number;
    pageSize: number;
}
