


import { baseApi } from "@/lib/api/baseApi";
import { IApiPaginationRequest, IApiResponse } from "../api.types";
import { buildPaginationQuery } from "../apiQueryBuilder";
import { IWaiverSetup } from "@/app/(dashboard)/accounts/setup/waiver/waiver-setup.types";
import { IWaiverSetupForm } from "@/app/(dashboard)/accounts/setup/waiver/waiver-setup.schema";

type IWaiverPayload = Omit<IWaiverSetupForm, "sl"> & {
    sl: number;
};


export const waiverApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({

        // Get All Waivers
        getAllWaivers: builder.query<
            IApiResponse<IWaiverSetup[]>,
            IApiPaginationRequest | void
        >({
            query: (params) => ({
                url: `/finance/waivers${buildPaginationQuery(params)}`,
                method: "GET",
            }),
            providesTags: ["Waiver"],
        }),

        // Create Waiver
        createWaiver: builder.mutation<
            IWaiverSetup,
            IWaiverPayload
        >({
            query: (body) => ({
                url: "/finance/waivers",
                method: "POST",
                body,
            }),
            invalidatesTags: ["Waiver"],
        }),

        // Get Waiver By ID
        getWaiverById: builder.query<
            IWaiverSetup,
            string
        >({
            query: (id) => ({
                url: `/finance/waivers/${id}`,
                method: "GET",
            }),
            providesTags: ["Waiver"],
        }),

        // Update Waiver
        updateWaiver: builder.mutation<
            IWaiverSetup,
            { id: string; body: IWaiverPayload }
        >({
            query: ({ id, body }) => ({
                url: `/finance/waivers/${id}`,
                method: "PUT",
                body,
            }),
            invalidatesTags: ["Waiver"],
        }),

        // Delete Waiver
        deleteWaiver: builder.mutation<
            void,
            string
        >({
            query: (id) => ({
                url: `/finance/waivers/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Waiver"],
        }),

    }),
});

export const {
    useGetAllWaiversQuery,
    useGetWaiverByIdQuery,
    useCreateWaiverMutation,
    useUpdateWaiverMutation,
    useDeleteWaiverMutation,
} = waiverApi;
