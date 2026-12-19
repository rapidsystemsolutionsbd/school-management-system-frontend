import {
    IGroupSetup,
    IGroupSetupForm,
} from "@/app/(dashboard)/configuration/group-setup/group-setup.types";
import { baseApi } from "@/lib/api/baseApi";
import { IApiPaginationRequest, IApiResponse } from "../api.types";
import { buildPaginationQuery } from "../apiQueryBuilder";

type IGroupSetupPayload = Omit<IGroupSetupForm, "sl"> & {
    sl: number;
};

export const groupApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        // Get All Groups
        getAllGroups: builder.query<
            IApiResponse<IGroupSetup[]>,
            IApiPaginationRequest | void>({
                query: (params) => ({
                    url: `/academic/Groups${buildPaginationQuery(params)}`,
                    method: "GET",
                }),
                providesTags: ["Group"],
            }),

        // Create Group
        createGroup: builder.mutation<IGroupSetup, IGroupSetupPayload>({
            query: (body) => ({
                url: "/academic/Groups",
                method: "POST",
                body,
            }),
            invalidatesTags: ["Group"],
        }),

        // Get Group By ID
        getGroupById: builder.query<IGroupSetup, string>({
            query: (id) => ({
                url: `/academic/Groups/${id}`,
                method: "GET",
            }),
            providesTags: ["Group"],
        }),

        // Update Group
        updateGroup: builder.mutation<
            IGroupSetup,
            { id: string; body: IGroupSetupPayload }
        >({
            query: ({ id, body }) => ({
                url: `/academic/Groups/${id}`,
                method: "PUT",
                body,
            }),
            invalidatesTags: ["Group"],
        }),

        // Delete Group
        deleteGroup: builder.mutation<void, string>({
            query: (id) => ({
                url: `/academic/Groups/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Group"],
        }),
    }),
});

export const {
    useGetAllGroupsQuery,
    useCreateGroupMutation,
    useGetGroupByIdQuery,
    useUpdateGroupMutation,
    useDeleteGroupMutation,
} = groupApi;