// export type Permission =
//     | "add"
//     | "edit"
//     | "delete"
//     | "view";

// export interface IPermission {
//     _id?: string;
//     path: string;
//     name: string;
//     permissions: Permission[];
// }

// export interface IRole {
//     _id?: string;
//     role: string;
//     description: string;
//     isDeleted?: boolean;
//     userId?: string;
//     permissionModules: IPermission[];
//     createdAt?: string;
//     updatedAt?: string;
//     __v?: number;
// }

// export interface RoleModule {
//     _id?: string;
//     path: string;
//     name: string;
//     permissions: Permission[];
// }

export interface IRoleForm {
    name: string;
    description: string;
}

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
