
import type {
    IGroupConfiguration,
    IGroupConfigurationForm,
} from "@/app/(dashboard)/configuration/group-config/group-configuration.types";

import { baseApi } from "@/lib/api/baseApi";
import { IApiPaginationRequest, IApiResponse } from "../api.types";
import { buildPaginationQuery } from "../apiQueryBuilder";

interface IGroupConfigurationParams {
    classId: string;
    versionId: string;
}

export const groupConfigurationApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        // Get All Group Configurations
        getAllGroupConfigurations: builder.query<
            IApiResponse<IGroupConfiguration[]>,
            IApiPaginationRequest | void
        >({
            query: (params) => ({
                url: `/academic/group-configurations${buildPaginationQuery(params)}`,
                method: "GET",
            }),
            providesTags: ["GroupConfig"],
        }),

        // Create Group Configuration
        createGroupConfiguration: builder.mutation<
            IGroupConfiguration,
            IGroupConfigurationForm
        >({
            query: (body) => ({
                url: "/academic/group-configurations",
                method: "POST",
                body,
            }),
            invalidatesTags: ["GroupConfig"],
        }),

        // Update Group Configuration
        updateGroupConfiguration: builder.mutation<
            IGroupConfiguration,
            IGroupConfigurationForm
        >({
            query: (body) => ({
                url: "/academic/group-configurations",
                method: "PUT",
                body,
            }),
            invalidatesTags: ["GroupConfig"],
        }),

        // Get Group Configuration By Class & Version
        getGroupConfigurationById: builder.query<
            IGroupConfiguration,
            IGroupConfigurationParams
        >({
            query: ({ classId, versionId }) => ({
                url: `/academic/group-configurations/${classId}/${versionId}`,
                method: "GET",
            }),
            providesTags: ["GroupConfig"],
        }),

        // Delete Group Configuration
        deleteGroupConfiguration: builder.mutation<
            void,
            IGroupConfigurationParams
        >({
            query: ({ classId, versionId }) => ({
                url: `/academic/group-configurations/${classId}/${versionId}`,
                method: "DELETE",
            }),
            invalidatesTags: ["GroupConfig"],
        }),
    }),
});

export const {
    useGetAllGroupConfigurationsQuery,
    useCreateGroupConfigurationMutation,
    useUpdateGroupConfigurationMutation,
    useGetGroupConfigurationByIdQuery,
    useDeleteGroupConfigurationMutation,
} = groupConfigurationApi;
