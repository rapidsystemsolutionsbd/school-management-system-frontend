

import { baseApi } from "@/lib/api/baseApi";
import { IApiPaginationRequest, IApiResponse } from "../api.types";
import { buildPaginationQuery } from "../apiQueryBuilder";
import { IFeeSubHeadSetupForm } from "@/app/(dashboard)/accounts/setup/fee-sub-head-setup/fee-sub-head-setup.schema";
import { IFeeSubHeadSetup } from "@/app/(dashboard)/accounts/setup/fee-sub-head-setup/fee-sub-head-setup.types";

type IFeeSubHeadPayload = Omit<IFeeSubHeadSetupForm, "sl"> & {
    sl: number;
};

export const feeSubHeadApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({

        // Get All Fee Sub Heads
        getAllFeeSubHeads: builder.query<
            IApiResponse<IFeeSubHeadSetup[]>,
            IApiPaginationRequest | void
        >({
            query: (params) => ({
                url: `/finance/fee-sub-heads${buildPaginationQuery(params)}`,
                method: "GET",
            }),
            providesTags: ["FeeSubHead"],
        }),

        // Create Fee Sub Head
        createFeeSubHead: builder.mutation<
            IFeeSubHeadSetup,
            IFeeSubHeadPayload
        >({
            query: (body) => ({
                url: "/finance/fee-sub-heads",
                method: "POST",
                body,
            }),
            invalidatesTags: ["FeeSubHead"],
        }),

        // Get Fee Sub Head By ID
        getFeeSubHeadById: builder.query<
            IFeeSubHeadSetup,
            string
        >({
            query: (id) => ({
                url: `/finance/fee-sub-heads/${id}`,
                method: "GET",
            }),
            providesTags: ["FeeSubHead"],
        }),

        // Update Fee Sub Head
        updateFeeSubHead: builder.mutation<
            IFeeSubHeadSetup,
            { id: string; body: IFeeSubHeadPayload }
        >({
            query: ({ id, body }) => ({
                url: `/finance/fee-sub-heads/${id}`,
                method: "PUT",
                body,
            }),
            invalidatesTags: ["FeeSubHead"],
        }),

        // Delete Fee Sub Head
        deleteFeeSubHead: builder.mutation<
            void,
            string
        >({
            query: (id) => ({
                url: `/finance/fee-sub-heads/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["FeeSubHead"],
        }),

    }),
});

export const {
    useGetAllFeeSubHeadsQuery,
    useCreateFeeSubHeadMutation,
    useGetFeeSubHeadByIdQuery,
    useUpdateFeeSubHeadMutation,
    useDeleteFeeSubHeadMutation,
} = feeSubHeadApi;
