

import { baseApi } from "@/lib/api/baseApi";
import { IApiPaginationRequest, IApiResponse } from "../api.types";
import { buildPaginationQuery } from "../apiQueryBuilder";
import { IFeeSubHeadConfig } from "@/app/(dashboard)/accounts/config/fee-sub-head/fee-sub-head.types";
import { IFeeSubHeadConfigForm } from "@/app/(dashboard)/accounts/config/fee-sub-head/fee-sub-head.schema";

export const feeSubHeadConfigurationApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({

        // Get All Fee Sub Head Configurations
        getAllFeeSubHeadConfigurations: builder.query<
            IApiResponse<IFeeSubHeadConfig[]>,
            IApiPaginationRequest | void
        >({
            query: (params) => ({
                url: `/finance/fee-sub-head-configurations${buildPaginationQuery(params)}`,
                method: "GET",
            }),
            providesTags: ["FeeSubHeadConfiguration"],
        }),
        // Get All Fee Sub Head Configurations
        getAllFeeSubHeadConfigurationsGroup: builder.query<
            IApiResponse<IFeeSubHeadConfig[]>,
            IApiPaginationRequest | void
        >({
            query: (params) => ({
                url: `/finance/fee-sub-head-configurations/cascade${buildPaginationQuery(params)}`,
                method: "GET",
            }),
            providesTags: ["FeeSubHeadConfiguration"],
        }),

        // Create Fee Sub Head Configuration
        createFeeSubHeadConfiguration: builder.mutation<
            IFeeSubHeadConfig,
            IFeeSubHeadConfigForm
        >({
            query: (body) => ({
                url: "/finance/fee-sub-head-configurations",
                method: "POST",
                body,
            }),
            invalidatesTags: ["FeeSubHeadConfiguration"],
        }),

        // Update Fee Sub Head Configuration
        updateFeeSubHeadConfiguration: builder.mutation<
            IFeeSubHeadConfig,
            { id: string; body: IFeeSubHeadConfigForm }
        >({
            query: (body) => ({
                url: "/finance/fee-sub-head-configurations",
                method: "PUT",
                body,
            }),
            invalidatesTags: ["FeeSubHeadConfiguration"],
        }),

        // Get Fee Sub Head Configuration By Fee Head ID
        getFeeSubHeadConfigurationByFeeHeadId: builder.query<
            IFeeSubHeadConfig,
            string
        >({
            query: (feeHeadId) => ({
                url: `/finance/fee-sub-head-configurations/${feeHeadId}`,
                method: "GET",
            }),
            providesTags: ["FeeSubHeadConfiguration"],
        }),

        // Delete Fee Sub Head Configuration
        deleteFeeSubHeadConfiguration: builder.mutation<
            void,
            string
        >({
            query: (feeHeadId) => ({
                url: `/finance/fee-sub-head-configurations/${feeHeadId}`,
                method: "DELETE",
            }),
            invalidatesTags: ["FeeSubHeadConfiguration"],
        }),

    }),
});

export const {
    useGetAllFeeSubHeadConfigurationsQuery,
    useGetAllFeeSubHeadConfigurationsGroupQuery,
    useCreateFeeSubHeadConfigurationMutation,
    useUpdateFeeSubHeadConfigurationMutation,
    useGetFeeSubHeadConfigurationByFeeHeadIdQuery,
    useDeleteFeeSubHeadConfigurationMutation,
} = feeSubHeadConfigurationApi;
