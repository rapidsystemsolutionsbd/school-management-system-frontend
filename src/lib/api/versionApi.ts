
import {
    IVersionSetup,
    IVersionSetupForm,
} from "@/app/(dashboard)/configuration/version-setup/version-setup.types";

import { baseApi } from "@/lib/api/baseApi";
import { IApiPaginationRequest, IApiResponse } from "../api.types";
import { buildPaginationQuery } from "../apiQueryBuilder";

export const versionApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({

        // Get All Versions
        getAllVersions: builder.query<
            IApiResponse<IVersionSetup[]>,
            IApiPaginationRequest | void>({
                query: (params) => ({
                    url: `/academic/Versions${buildPaginationQuery(params)}`,
                    method: "GET",
                }),
                providesTags: ["Version"],
            }),

        // Create Version
        createVersion: builder.mutation<
            IVersionSetup,
            IVersionSetupForm
        >({
            query: (body) => ({
                url: "/academic/Versions",
                method: "POST",
                body,
            }),
            invalidatesTags: ["Version"],
        }),

        // Get Version By ID
        getVersionById: builder.query<IVersionSetup, string>({
            query: (id) => ({
                url: `/academic/Versions/${id}`,
                method: "GET",
            }),
            providesTags: ["Version"],
        }),

        // Update Version
        updateVersion: builder.mutation<
            IVersionSetup,
            { id: string; body: IVersionSetupForm }
        >({
            query: ({ id, body }) => ({
                url: `/academic/Versions/${id}`,
                method: "PUT",
                body,
            }),
            invalidatesTags: ["Version"],
        }),

        // Delete Version
        deleteVersion: builder.mutation<void, string>({
            query: (id) => ({
                url: `/academic/Versions/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Version"],
        }),

    }),
});

export const {
    useGetAllVersionsQuery,
    useCreateVersionMutation,
    useGetVersionByIdQuery,
    useUpdateVersionMutation,
    useDeleteVersionMutation,
} = versionApi;
