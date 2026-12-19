
import {
    ISectionSetup,
    ISectionSetupForm,
} from "@/app/(dashboard)/configuration/section-setup/section-setup.types";

import { baseApi } from "@/lib/api/baseApi";
import { IApiPaginationRequest, IApiResponse } from "../api.types";
import { buildPaginationQuery } from "../apiQueryBuilder";

type ISectionSetupPayload = Omit<ISectionSetupForm, "sl"> & {
    sl: number;
};

export const sectionApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({

        // Get All Sections
        getAllSections: builder.query<
            IApiResponse<ISectionSetup[]>,
            IApiPaginationRequest | void>({
                query: (params) => ({
                    url: `/academic/Sections${buildPaginationQuery(params)}`,
                    method: "GET",
                }),
                providesTags: ["Section"],
            }),

        // Create Section
        createSection: builder.mutation<
            ISectionSetup,
            ISectionSetupPayload
        >({
            query: (body) => ({
                url: "/academic/Sections",
                method: "POST",
                body,
            }),
            invalidatesTags: ["Section"],
        }),

        // Get Section By ID
        getSectionById: builder.query<ISectionSetup, string>({
            query: (id) => ({
                url: `/academic/Sections/${id}`,
                method: "GET",
            }),
            providesTags: ["Section"],
        }),

        // Update Section
        updateSection: builder.mutation<
            ISectionSetup,
            { id: string; body: ISectionSetupPayload }
        >({
            query: ({ id, body }) => ({
                url: `/academic/Sections/${id}`,
                method: "PUT",
                body,
            }),
            invalidatesTags: ["Section"],
        }),

        // Delete Section
        deleteSection: builder.mutation<void, string>({
            query: (id) => ({
                url: `/academic/Sections/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Section"],
        }),

    }),
});

export const {
    useGetAllSectionsQuery,
    useCreateSectionMutation,
    useGetSectionByIdQuery,
    useUpdateSectionMutation,
    useDeleteSectionMutation,
} = sectionApi;
