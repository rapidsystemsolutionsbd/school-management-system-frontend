import type { EndpointPermissionFormValues, UpdateEndpointPermissionFormValues } from "./endpoint-permission.schema";

export type HttpMethod = EndpointPermissionFormValues["httpMethod"];

export type IEndpointPermissionForm = EndpointPermissionFormValues;

export interface IEndpointPermission extends IEndpointPermissionForm {
    id: string;
    createdAt?: string;
    updatedAt?: string;
}

export type IUpdateEndpointPermissionRequest = UpdateEndpointPermissionFormValues;

export interface IEndpointPermissionListResponse {
    items: IEndpointPermission[];
    total: number;
    page: number;
    pageSize: number;
}
