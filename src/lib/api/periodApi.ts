
import { baseApi } from "@/lib/api/baseApi";
import { IApiPaginationRequest, IApiResponse } from "../api.types";
import { buildPaginationQuery } from "../apiQueryBuilder";
import { IPeriodForm } from "@/app/(dashboard)/students-attendance/config/period/period.schema";
import { IPeriod } from "@/app/(dashboard)/students-attendance/config/period/period.type";

export const PeriodApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({

        // Get All Attendance Periods
        getAllPeriods: builder.query<
            IApiResponse<IPeriod[]>,
            IApiPaginationRequest | void
        >({
            query: (params) => ({
                url: `/attendance/periods${buildPaginationQuery(params)}`,
                method: "GET",
            }),
            providesTags: ["Period"],
        }),

        // Create Attendance Period
        createPeriod: builder.mutation<
            IPeriod,
            IPeriodForm
        >({
            query: (body) => ({
                url: "/attendance/periods",
                method: "POST",
                body,
            }),
            invalidatesTags: ["Period"],
        }),

        // Get Attendance Period By ID
        getPeriodById: builder.query<
            IPeriod,
            string
        >({
            query: (id) => ({
                url: `/attendance/periods/${id}`,
                method: "GET",
            }),
            providesTags: ["Period"],
        }),

        // Update Attendance Period
        updatePeriod: builder.mutation<
            IPeriod,
            { id: string; body: IPeriodForm }
        >({
            query: ({ id, body }) => ({
                url: `/attendance/periods/${id}`,
                method: "PUT",
                body,
            }),
            invalidatesTags: ["Period"],
        }),

        // Delete Attendance Period
        deletePeriod: builder.mutation<void, string>({
            query: (id) => ({
                url: `/attendance/periods/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Period"],
        }),

    }),
});

export const {
    useGetAllPeriodsQuery,
    useCreatePeriodMutation,
    useGetPeriodByIdQuery,
    useUpdatePeriodMutation,
    useDeletePeriodMutation,
} = PeriodApi;
