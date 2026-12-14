
import type { ITenant, ITenantForm } from "@/app/(dashboard)/tenants/tenant.types";
import { baseApi } from "@/lib/api/baseApi";

export const tenantApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({

        // Get All Tenants
        getAllTenants: builder.query<ITenant[], void>({
            query: () => ({
                url: "/admin/Tenants",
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
    useCreateTenantMutation,
} = tenantApi;
