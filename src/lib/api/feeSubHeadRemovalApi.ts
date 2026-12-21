

import { baseApi } from "@/lib/api/baseApi";
import { IApiResponse } from "../api.types";
import { IFeeSubHeadConfigResponse } from "@/app/(dashboard)/accounts/config/fee-amount/fee-sub-head.types";

export const feeSubHeadRemovalApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({

        // Get Students With Fee Sub Head Removals
        getFeeSubHeadRemovalStudents: builder.query<
            IApiResponse<IFeeSubHeadConfigResponse[]>,
            void
        >({
            query: () => ({
                url: "/finance/fee-sub-head-removals/students",
                method: "GET",
            }),
            providesTags: ["FeeSubHeadRemoval"],
        }),

        // Create Fee Sub Head Removal
        createFeeSubHeadRemoval: builder.mutation<
            IFeeSubHeadConfigResponse,
            IFeeSubHeadConfigResponse
        >({
            query: (body) => ({
                url: "/finance/fee-sub-head-removals",
                method: "POST",
                body,
            }),
            invalidatesTags: ["FeeSubHeadRemoval"],
        }),

        // Update Fee Sub Head Removal
        updateFeeSubHeadRemoval: builder.mutation<
            IFeeSubHeadConfigResponse,
            IFeeSubHeadConfigResponse
        >({
            query: (body) => ({
                url: "/finance/fee-sub-head-removals",
                method: "PUT",
                body,
            }),
            invalidatesTags: ["FeeSubHeadRemoval"],
        }),

        // Delete Fee Sub Head Removal
        deleteFeeSubHeadRemoval: builder.mutation<
            void,
            IFeeSubHeadConfigResponse
        >({
            query: (body) => ({
                url: "/finance/fee-sub-head-removals",
                method: "DELETE",
                body,
            }),
            invalidatesTags: ["FeeSubHeadRemoval"],
        }),

    }),
});

export const {
    useGetFeeSubHeadRemovalStudentsQuery,
    useCreateFeeSubHeadRemovalMutation,
    useUpdateFeeSubHeadRemovalMutation,
    useDeleteFeeSubHeadRemovalMutation,
} = feeSubHeadRemovalApi;
