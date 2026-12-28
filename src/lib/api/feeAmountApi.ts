


import { baseApi } from "@/lib/api/baseApi";
import { IApiPaginationRequest, IApiResponse } from "../api.types";
import { buildPaginationQuery } from "../apiQueryBuilder";
import { IFeeAmountConfig } from "@/app/(dashboard)/accounts/config/fee-amount/fee-sub-head.types";

// API payload
type IFeeAmountPayload = IFeeAmountConfig;

export const feeAmountApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({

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
    useGetAllFeeAmountsQuery,
    useLazyGetAllFeeAmountsQuery,
    useUpdateFeeAmountMutation,
} = feeAmountApi;
