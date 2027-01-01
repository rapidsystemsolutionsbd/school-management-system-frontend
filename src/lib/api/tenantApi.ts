
import type {
    ITenant,
    ITenantForm,
} from "@/app/(dashboard)/tenants/tenant.types";

import { baseApi } from "@/lib/api/baseApi";
import {
    IApiPaginationRequest,
    IApiResponse,
} from "../api.types";
import { buildPaginationQuery } from "../apiQueryBuilder";

interface ITenantUpdateRequest {
    id: string;
    body: Partial<ITenant>;
}

interface ITenantImageUploadRequest {
    id: string;
    body: FormData;
}

export const tenantApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({

        // Get All Tenants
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

        // Get Tenant By ID
        getTenantById: builder.query<
            IApiResponse<ITenant>,
            string
        >({
            query: (id) => ({
                url: `/admin/Tenants/${id}`,
                method: "GET",
            }),
            providesTags: ["Tenant"],
        }),

        // Get Tenant By Subdomain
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
        createTenant: builder.mutation<
            IApiResponse<ITenant>,
            ITenantForm
        >({
            query: (body) => ({
                url: "/admin/Tenants",
                method: "POST",
                body,
            }),
            invalidatesTags: ["Tenant"],
        }),

        // Update Tenant (JSON)
        updateTenant: builder.mutation<
            IApiResponse<ITenant>,
            ITenantUpdateRequest
        >({
            query: ({ id, body }) => ({
                url: `/admin/Tenants/${id}`,
                method: "PUT",
                body,
            }),
            invalidatesTags: ["Tenant"],
        }),

        // Delete Tenant
        deleteTenant: builder.mutation<
            IApiResponse<null>,
            string
        >({
            query: (id) => ({
                url: `/admin/Tenants/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Tenant"],
        }),

        // Upload Institute Logo
        uploadTenantLogo: builder.mutation<
            IApiResponse<ITenant>,
            ITenantImageUploadRequest
        >({
            query: ({ id, body }) => ({
                url: `/admin/Tenants/${id}/logo`,
                method: "POST",
                body,
            }),
            invalidatesTags: ["Tenant"],
        }),

        // Upload Institute Head Signature
        uploadTenantHeadSign: builder.mutation<
            IApiResponse<ITenant>,
            ITenantImageUploadRequest
        >({
            query: ({ id, body }) => ({
                url: `/admin/Tenants/${id}/head-sign`,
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
    useUpdateTenantMutation,
    useDeleteTenantMutation,
    useUploadTenantLogoMutation,
    useUploadTenantHeadSignMutation,
} = tenantApi;
