import { baseApi } from "@/lib/api/baseApi";
import type {
    IApiPaginationRequest,
    IApiResponse,
} from "../api.types";
import { buildPaginationQuery } from "../apiQueryBuilder";
import { ICreateBulkStudentRequest, ICreateStudentResponse } from "@/app/(dashboard)/students/registration/student.types";
import { IStudent, IStudentShortList } from "@/app/(dashboard)/students/update/student.type";

export const studentApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({

        // Get All Students
        getAllStudents: builder.query<
            IApiResponse<IStudent[]>,
            IApiPaginationRequest | void
        >({
            query: (params) => ({
                url: `/student/students${buildPaginationQuery(params)}`,
                method: "GET",
            }),
            providesTags: ["Student"],
        }),
        getAllStudentsShortList: builder.query<
            IApiResponse<IStudentShortList[]>,
            IApiPaginationRequest | void
        >({
            query: (params) => ({
                url: `/student/students/short-list${buildPaginationQuery(params)}`,
                method: "GET",
            }),
            providesTags: ["Student"],
        }),

        getStudentsReport: builder.query<
            IApiResponse<IStudent[]>,
            IApiPaginationRequest | void
        >({
            query: (params) => ({
                url: `/student/students/report${buildPaginationQuery(params)}`,
                method: "GET",
            }),
            providesTags: ["Student"],
        }),

        // Get Student By ID
        getStudentById: builder.query<IStudent, string>({
            query: (id) => ({
                url: `/student/students/${id}`,
                method: "GET",
            }),
            providesTags: ["Student"],
        }),

        // Create Student
        createStudent: builder.mutation<
            IApiResponse<ICreateStudentResponse>,
            ICreateBulkStudentRequest
        >({
            query: (body) => ({
                url: "/student/students",
                method: "POST",
                body,
            }),
            invalidatesTags: ["Student"],
        }),

        // Create Student
        createBulkStudent: builder.mutation<
            IApiResponse<ICreateStudentResponse>,
            ICreateBulkStudentRequest
        >({
            query: (body) => ({
                url: "/student/students/bulk",
                method: "POST",
                body,
            }),
            invalidatesTags: ["Student"],
        }),

        createStudentByExcel: builder.mutation<
            IApiResponse<ICreateStudentResponse>,
            FormData
        >({
            query: (body) => ({
                url: "/student/students/bulk/excel",
                method: "POST",
                body,
            }),
            invalidatesTags: ["Student"],
        }),

        // Update Student
        updateStudent: builder.mutation<
            IStudent,
            { id: string; body: IStudent }
        >({
            query: ({ id, body }) => ({
                url: `/student/students/${id}`,
                method: "PUT",
                body,
            }),
            invalidatesTags: ["Student"],
        }),

        // Update Student Photos (Bulk)
        updateStudentPhotos: builder.mutation<
            IApiResponse<unknown>,
            FormData
        >({
            query: (body) => ({
                url: "/student/students/photos",
                method: "POST",
                body,
            }),
            invalidatesTags: ["Student"],
        }),

        // Update Individual Student Photo
        updateStudentPhotoById: builder.mutation<
            IApiResponse<unknown>,
            { id: string; file: File }
        >({
            query: ({ id, file }) => {
                const body = new FormData();
                body.append("file", file);

                return {
                    url: `/student/students/${id}/photo`,
                    method: "POST",
                    body,
                };
            },
            invalidatesTags: ["Student"],
        }),

        // Delete Student
        deleteStudent: builder.mutation<void, string>({
            query: (id) => ({
                url: `/student/students/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Student"],
        }),

    }),
});

export const {
    useGetAllStudentsQuery,
    useLazyGetAllStudentsQuery,
    useGetAllStudentsShortListQuery,
    useLazyGetAllStudentsShortListQuery,
    useGetStudentsReportQuery,
    useGetStudentByIdQuery,
    useCreateStudentMutation,
    useCreateBulkStudentMutation,
    useCreateStudentByExcelMutation,
    useUpdateStudentMutation,
    useUpdateStudentPhotosMutation,
    useUpdateStudentPhotoByIdMutation,
    useDeleteStudentMutation,
} = studentApi;
