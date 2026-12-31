


import { baseApi } from "@/lib/api/baseApi";
import { IApiPaginationRequest, IApiResponse } from "../api.types";
import { buildPaginationQuery } from "../apiQueryBuilder";
import { IFeeAmountConfig, IFilterFeeAmount } from "@/app/(dashboard)/accounts/config/fee-amount/fee-sub-head.types";
import { IFeeHeadSetup } from "@/app/(dashboard)/accounts/setup/fee-head-setup/fee-head-setup.types";

// API payload
type IFeeAmountPayload = IFeeAmountConfig;

export const feeAmountApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({

        // Create Fee Head
        createFeeAmounts: builder.mutation<
            IFeeHeadSetup,
            IFilterFeeAmount
        >({
            query: (body) => ({
                url: "/finance/fee-amounts/generate-missing",
                method: "POST",
                body,
            }),
            invalidatesTags: ["FeeAmount"],
        }),


        // Get All Fee Amounts
        getAllFeeAmounts: builder.query<
            IApiResponse<IFeeAmountPayload[]>,
            IApiPaginationRequest | void
        >({
            query: (params) => ({
                url: `/finance/fee-amounts${buildPaginationQuery(params)}`,
                method: "GET",
            }),
            providesTags: ["FeeAmount"],
        }),

        // Update Fee Amount
        updateFeeAmount: builder.mutation<
            IFeeAmountPayload,
            IFeeAmountPayload
        >({
            query: (body) => ({
                url: "/finance/fee-amounts",
                method: "PUT",
                body,
            }),
            invalidatesTags: ["FeeAmount"],
        }),


    }),
});

export const {
    useCreateFeeAmountsMutation,
    useGetAllFeeAmountsQuery,
    useLazyGetAllFeeAmountsQuery,
    useUpdateFeeAmountMutation,
} = feeAmountApi;
