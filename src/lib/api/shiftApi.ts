import {
    IShiftSetup,
    IShiftSetupForm,
} from "@/app/(dashboard)/configuration/shift-setup/shift-setup.types";
import { baseApi } from "@/lib/api/baseApi";
import { IApiPaginationRequest, IApiResponse } from "../api.types";
import { buildPaginationQuery } from "../apiQueryBuilder";

type IShiftSetupPayload = Omit<IShiftSetupForm, "sl"> & {
    sl: number;
};

export const shiftApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        // Get All Shifts
        getAllShifts: builder.query<
            IApiResponse<IShiftSetup[]>,
            IApiPaginationRequest | void>({
                query: (params) => ({
                    url: `/academic/Shifts${buildPaginationQuery(params)}`,
                    method: "GET",
                }),
                providesTags: ["Shift"],
            }),

        // Create Shift
        createShift: builder.mutation<IShiftSetup, IShiftSetupPayload>({
            query: (body) => ({
                url: "/academic/Shifts",
                method: "POST",
                body,
            }),
            invalidatesTags: ["Shift"],
        }),

        // Get Shift By ID
        getShiftById: builder.query<IShiftSetup, string>({
            query: (id) => ({
                url: `/academic/Shifts/${id}`,
                method: "GET",
            }),
            providesTags: ["Shift"],
        }),

        // Update Shift
        updateShift: builder.mutation<
            IShiftSetup,
            { id: string; body: IShiftSetupPayload }
        >({
            query: ({ id, body }) => ({
                url: `/academic/Shifts/${id}`,
                method: "PUT",
                body,
            }),
            invalidatesTags: ["Shift"],
        }),

        // Delete Shift
        deleteShift: builder.mutation<void, string>({
            query: (id) => ({
                url: `/academic/Shifts/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Shift"],
        }),
    }),
});

export const {
    useGetAllShiftsQuery,
    useCreateShiftMutation,
    useGetShiftByIdQuery,
    useUpdateShiftMutation,
    useDeleteShiftMutation,
} = shiftApi;