


import { baseApi } from "@/lib/api/baseApi";
import { IApiPaginationRequest, IApiResponse } from "../api.types";
import { buildPaginationQuery } from "../apiQueryBuilder";
import { IFeeHeadSetup } from "@/app/(dashboard)/accounts/setup/fee-head-setup/fee-head-setup.types";
import { IFeeHeadSetupForm } from "@/app/(dashboard)/accounts/setup/fee-head-setup/fee-head-setup.schema";

type IFeeHeadPayload = Omit<IFeeHeadSetupForm, "sl"> & {
    sl: number;
};

export const feeHeadApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({

        // Get All Fee Heads
        getAllFeeHeads: builder.query<
            IApiResponse<IFeeHeadSetup[]>,
            IApiPaginationRequest | void
        >({
            query: (params) => ({
                url: `/finance/fee-heads${buildPaginationQuery(params)}`,
                method: "GET",
            }),
            providesTags: ["FeeHead"],
        }),

        // Create Fee Head
        createFeeHead: builder.mutation<
            IFeeHeadSetup,
            IFeeHeadPayload
        >({
            query: (body) => ({
                url: "/finance/fee-heads",
                method: "POST",
                body,
            }),
            invalidatesTags: ["FeeHead"],
        }),

        // Get Fee Head By ID
        getFeeHeadById: builder.query<
            IFeeHeadSetup,
            string
        >({
            query: (id) => ({
                url: `/finance/fee-heads/${id}`,
                method: "GET",
            }),
            providesTags: ["FeeHead"],
        }),

        // Update Fee Head
        updateFeeHead: builder.mutation<
            IFeeHeadSetup,
            { id: string; body: IFeeHeadPayload }
        >({
            query: ({ id, body }) => ({
                url: `/finance/fee-heads/${id}`,
                method: "PUT",
                body,
            }),
            invalidatesTags: ["FeeHead"],
        }),

        // Delete Fee Head
        deleteFeeHead: builder.mutation<
            void,
            string
        >({
            query: (id) => ({
                url: `/finance/fee-heads/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["FeeHead"],
        }),

    }),
});

export const {
    useGetAllFeeHeadsQuery,
    useGetFeeHeadByIdQuery,
    useCreateFeeHeadMutation,
    useUpdateFeeHeadMutation,
    useDeleteFeeHeadMutation,
} = feeHeadApi;
