import type { IApiPaginationRequest } from "@/lib/api.types";

type QueryParams = Record<
    string,
    string | number | boolean | null | undefined
>;

export function buildQueryString(
    params?: QueryParams
): string {
    if (!params) return "";

    const searchParams = new URLSearchParams();

    Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
            searchParams.append(key, String(value));
        }
    });

    const queryString = searchParams.toString();
    console.log(queryString)
    return queryString ? `?${queryString}` : "";
}

export function buildPaginationQuery(
    params?: IApiPaginationRequest | void
): string {
    if (!params) return "";

    const searchParams = new URLSearchParams();

    if (params.page !== undefined) {
        searchParams.append("Page", String(params.page));
    }

    if (params.pageSize !== undefined) {
        searchParams.append("PageSize", String(params.pageSize));
    }

    params.filters?.forEach(({ key, value }) => {
        if (value !== undefined && value !== null && value !== "") {
            searchParams.append(key, String(value));
        }
    });

    const queryString = searchParams.toString();
    console.log(queryString)
    return queryString ? `?${queryString}` : "";
}
