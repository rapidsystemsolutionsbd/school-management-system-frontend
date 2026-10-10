import type { PermissionFormValues } from "./permission.schema";

export type IPermissionForm = PermissionFormValues;

export interface IPermission extends IPermissionForm {
    id: string;
    createdAt?: string;
    updatedAt?: string;
}
