
import {
    IClassSetup,
    IClassSetupForm,
} from "@/app/(dashboard)/configuration/class-setup/class-setup.types";

import { baseApi } from "@/lib/api/baseApi";
import { IApiPaginationRequest, IApiResponse } from "../api.types";
import { buildPaginationQuery } from "../apiQueryBuilder";

// API payload: SL is sent as a number
type IClassSetupPayload = Omit<IClassSetupForm, "sl"> & {
    sl: number;
};

export const classApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({

        // Get All Classes
        getAllClasses: builder.query<
            IApiResponse<IClassSetup[]>,
            IApiPaginationRequest | void>({
                query: (params) => ({
                    url: `/academic/Classes${buildPaginationQuery(params)}`,
                    method: "GET",
                }),
                providesTags: ["Class"],
            }),

        // Create Class
        createClass: builder.mutation<
            IClassSetup,
            IClassSetupPayload
        >({
            query: (body) => ({
                url: "/academic/Classes",
                method: "POST",
                body,
            }),
            invalidatesTags: ["Class"],
        }),

        // Get Class By ID
        getClassById: builder.query<IClassSetup, string>({
            query: (id) => ({
                url: `/academic/Classes/${id}`,
                method: "GET",
            }),
            providesTags: ["Class"],
        }),

        // Update Class
        updateClass: builder.mutation<
            IClassSetup,
            { id: string; body: IClassSetupPayload }
        >({
            query: ({ id, body }) => ({
                url: `/academic/Classes/${id}`,
                method: "PUT",
                body,
            }),
            invalidatesTags: ["Class"],
        }),

        // Delete Class
        deleteClass: builder.mutation<void, string>({
            query: (id) => ({
                url: `/academic/Classes/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Class"],
        }),

    }),
});

export const {
    useGetAllClassesQuery,
    useCreateClassMutation,
    useGetClassByIdQuery,
    useUpdateClassMutation,
    useDeleteClassMutation,
} = classApi;
