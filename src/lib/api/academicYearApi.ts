
import { IYearSetup, IYearSetupForm } from "@/app/(dashboard)/configuration/year-setup/year-setup.types";
import { baseApi } from "@/lib/api/baseApi";
import { IApiPaginationRequest, IApiResponse } from "../api.types";
import { buildPaginationQuery } from "../apiQueryBuilder";

export const academicYearApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({

        // Get All Academic Years
        getAllAcademicYears: builder.query<
            IApiResponse<IYearSetup[]>,
            IApiPaginationRequest | void
        >({
            query: (params) => ({
                url: `/academic/academic-years${buildPaginationQuery(params)}`,
                method: "GET",
            }),
            providesTags: ["AcademicYear"],
        }),

        // Create Academic Year
        createAcademicYear: builder.mutation<
            IYearSetup,
            IYearSetupForm
        >({
            query: (body) => ({
                url: "/academic/academic-years",
                method: "POST",
                body,
            }),
            invalidatesTags: ["AcademicYear"],
        }),

        // Get Academic Year By ID
        getAcademicYearById: builder.query<
            IYearSetup,
            string
        >({
            query: (id) => ({
                url: `/academic/academic-years/${id}`,
                method: "GET",
            }),
            providesTags: ["AcademicYear"],
        }),

        // Update Academic Year
        updateAcademicYear: builder.mutation<
            IYearSetup,
            { id: string; body: IYearSetupForm }
        >({
            query: ({ id, body }) => ({
                url: `/academic/academic-years/${id}`,
                method: "PUT",
                body,
            }),
            invalidatesTags: ["AcademicYear"],
        }),

        // Delete Academic Year
        deleteAcademicYear: builder.mutation<void, string>({
            query: (id) => ({
                url: `/academic/academic-years/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["AcademicYear"],
        }),

        // Set Current Academic Year
        setCurrentAcademicYear: builder.mutation<
            IYearSetup,
            string
        >({
            query: (id) => ({
                url: `/academic/academic-years/${id}/set-current`,
                method: "POST",
            }),
            invalidatesTags: ["AcademicYear"],
        }),

    }),
});

export const {
    useGetAllAcademicYearsQuery,
    useCreateAcademicYearMutation,
    useGetAcademicYearByIdQuery,
    useUpdateAcademicYearMutation,
    useDeleteAcademicYearMutation,
    useSetCurrentAcademicYearMutation,
} = academicYearApi;
