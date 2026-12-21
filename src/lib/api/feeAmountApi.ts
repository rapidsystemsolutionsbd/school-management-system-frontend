


import { baseApi } from "@/lib/api/baseApi";
import { IApiPaginationRequest, IApiResponse } from "../api.types";
import { buildPaginationQuery } from "../apiQueryBuilder";
import { IFeeSubHeadConfigResponse } from "@/app/(dashboard)/accounts/config/fee-amount/fee-sub-head.types";

// API payload
type IFeeAmountPayload = IFeeSubHeadConfigResponse;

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

        // Create Fee Amount
        createFeeAmount: builder.mutation<
            IFeeAmountPayload,
            IFeeAmountPayload
        >({
            query: (body) => ({
                url: "/finance/fee-amounts",
                method: "POST",
                body,
            }),
            invalidatesTags: ["FeeAmount"],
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

        // Delete Fee Amount
        deleteFeeAmount: builder.mutation<
            void,
            string
        >({
            query: (id) => ({
                url: `/finance/fee-amounts/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["FeeAmount"],
        }),

    }),
});

export const {
    useGetAllFeeAmountsQuery,
    useCreateFeeAmountMutation,
    useUpdateFeeAmountMutation,
    useDeleteFeeAmountMutation,
} = feeAmountApi;
