export interface IApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}

export interface IApiResponseWithMeta<T> extends IApiResponse<T> {
    total: number;
    count: number;
}