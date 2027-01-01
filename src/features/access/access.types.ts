export type PermissionType = "View" | "Create" | "Edit" | "Delete" | "Screen";

export interface IPermissionItem {
    code: string;
    name: string;
    type: PermissionType;
    isDefault: boolean;
}

export interface IPermissionGroup {
    group: string;
    permissions: IPermissionItem[];
}

export interface ICustomPermissionForm {
    module: string;
    feature: string;
    action: string;
    description: string;
}

export interface IRoleRef {
    id: string;
    name: string;
}

export interface IUserRef {
    id: string;
    fullName: string;
    email: string;
}

export interface IMyAccess {
    userId: string;
    hasFullAccess: boolean;
    roles: IRoleRef[];
    permissions: string[];
}

export interface IAccessRole {
    id: string;
    name: string;
    description: string;
    isSystemRole: boolean;
    userCount: number;
    permissionCount: number;
}

export interface IAccessRoleDetail extends IAccessRole {
    permissions: string[];
    users: IUserRef[];
}

export interface IRoleSave {
    name: string;
    description?: string;
    permissions: string[];
}

export interface IAccessUser {
    id: string;
    tenantId: string;
    schoolName: string;
    email: string;
    fullName: string;
    isActive: boolean;
    isSchoolAdmin: boolean;
    roles: IRoleRef[];
}

export interface IAccessUserDetail extends IAccessUser {
    directPermissions: string[];
    effectivePermissions: string[];
}

export interface IAccessUserQuery {
    page: number;
    pageSize: number;
    search?: string;
    roleId?: string;
    isActive?: boolean;
    tenantId?: string;
}

export interface IAccessUserCreate {
    email: string;
    fullName: string;
    password: string;
    roleIds: string[];
}

export interface IAccessUserUpdate {
    fullName: string;
    isActive: boolean;
    isSchoolAdmin?: boolean;
}

export interface IApiEndpoint {
    id: string;
    method: string;
    url: string;
    group: string;
    name: string;
    code: string;
    type: PermissionType;
    canBeGranted: boolean;
    isDefault: boolean;
    isPublic: boolean;
}
