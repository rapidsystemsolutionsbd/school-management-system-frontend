export interface IApiErrorResponse {
    status: number;
    data: {
        title: string;
        status: number;
        detail: string;
        instance: string;
    };
}
export interface IPagination {
    page: number;
    pageSize: number;
    totalCount: number;
    totalPages: number;
};

export interface IApiPaginationRequest {
    filters?: { key: string, value: string }[];
    page?: number;
    pageSize?: number;
}

export interface IApiResponse<T> {
    items: T;
    message: string;
    pagination: IPagination
}

