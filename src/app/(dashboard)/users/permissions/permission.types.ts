export interface IPermissionForm {
    name: string;
    description: string;
}

export interface IPermission extends IPermissionForm {
    id: string;
    createdAt?: string;
    updatedAt?: string;
}
