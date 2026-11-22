export interface IApiErrorResponse {
    status: number;
    data: {
        title: string;
        status: number;
        detail: string;
        instance: string;
    };
}