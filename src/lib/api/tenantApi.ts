
import type { ITenant, ITenantForm } from "@/app/(dashboard)/tenants/tenant.types";
import { baseApi } from "@/lib/api/baseApi";
import { IApiPaginationRequest, IApiResponse } from "../api.types";
import { buildPaginationQuery } from "../apiQueryBuilder";

export const tenantApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({

        getAllTenants: builder.query<
            IApiResponse<ITenant[]>,
            IApiPaginationRequest | void
        >({
            query: (params) => ({
                url: `/admin/Tenants${buildPaginationQuery(params)}`,
                method: "GET",
            }),
            providesTags: ["Tenant"],
        }),

        getTenantById: builder.query<
            IApiResponse<ITenant>,
            string
        >({
            query: (tenantId) => ({
                url: `/admin/Tenants/${tenantId}`,
                method: "GET",
            }),
            providesTags: ["Tenant"],
        }),

        getTenantBySubdomain: builder.query<
            IApiResponse<ITenant>,
            string
        >({
            query: (subdomain) => ({
                url: `/admin/Tenants/subdomain/${subdomain}`,
                method: "GET",
            }),
            providesTags: ["Tenant"],
        }),


        // Create Tenant
        createTenant: builder.mutation<ITenant, ITenantForm>({
            query: (body) => ({
                url: "/admin/Tenants",
                method: "POST",
                body,
            }),
            invalidatesTags: ["Tenant"],
        }),

    }),
});

export const {
    useGetAllTenantsQuery,
    useGetTenantByIdQuery,
    useGetTenantBySubdomainQuery,
    useCreateTenantMutation,
} = tenantApi;
