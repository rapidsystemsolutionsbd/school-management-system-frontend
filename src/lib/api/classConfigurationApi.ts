
import {
    IClassConfiguration,
    IClassConfigurationForm,
} from "@/app/(dashboard)/configuration/class-config/class-configuration.types";
import { baseApi } from "@/lib/api/baseApi";
import { IApiPaginationRequest, IApiResponse } from "../api.types";
import { buildPaginationQuery } from "../apiQueryBuilder";

export const classConfigurationApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        // Get All Class Configurations
        getAllClassConfigurations: builder.query<
            IApiResponse<IClassConfiguration[]>,
            IApiPaginationRequest | void>({
                query: (params) => ({
                    url: `/academic/class-configurations${buildPaginationQuery(params)}`,
                    method: "GET",
                }),
                providesTags: ["ClassConfig"],
            }),

        // Create Class Configuration
        createClassConfiguration: builder.mutation<
            IClassConfiguration,
            IClassConfigurationForm
        >({
            query: (body) => ({
                url: "/academic/class-configurations",
                method: "POST",
                body,
            }),
            invalidatesTags: ["ClassConfig"],
        }),

        // Get Class Configuration By ID
        getClassConfigurationById: builder.query<IClassConfiguration, string>({
            query: (id) => ({
                url: `/academic/class-configurations/${id}`,
                method: "GET",
            }),
            providesTags: ["ClassConfig"],
        }),

        // Update Class Configuration
        updateClassConfiguration: builder.mutation<
            IClassConfiguration,
            { id: string; body: IClassConfigurationForm }
        >({
            query: ({ id, body }) => ({
                url: `/academic/class-configurations/${id}`,
                method: "PUT",
                body,
            }),
            invalidatesTags: ["ClassConfig"],
        }),

        // Delete Class Configuration
        deleteClassConfiguration: builder.mutation<void, string>({
            query: (id) => ({
                url: `/academic/class-configurations/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["ClassConfig"],
        }),
    }),
});

export const {
    useGetAllClassConfigurationsQuery,
    useCreateClassConfigurationMutation,
    useGetClassConfigurationByIdQuery,
    useUpdateClassConfigurationMutation,
    useDeleteClassConfigurationMutation,
} = classConfigurationApi;
