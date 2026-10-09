export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export interface IEndpointPermissionForm {
    endpoint: string;
    httpMethod: HttpMethod;
    permissionId: string;
    description: string;
}

export interface IEndpointPermission extends IEndpointPermissionForm {
    id: string;
    createdAt?: string;
    updatedAt?: string;
}

export interface IUpdateEndpointPermissionRequest {
    description: string;
}

export interface IEndpointPermissionListResponse {
    items: IEndpointPermission[];
    total: number;
    page: number;
    pageSize: number;
}
