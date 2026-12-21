

import { baseApi } from "@/lib/api/baseApi";
import type {
    IApiPaginationRequest,
    IApiResponse,
} from "../api.types";

import { buildPaginationQuery } from "../apiQueryBuilder";

import { IStudent, IStudentForm } from "@/app/(dashboard)/students/excelInput/student.types";
import { ICreateBulkStudentRequest, ICreateStudentResponse } from "@/app/(dashboard)/students/registration/student.types";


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

        getFilterStudents: builder.query<
            IApiResponse<IStudent[]>,
            IApiPaginationRequest | void>({
                query: (params) => ({
                    url: `/student/students/filter${buildPaginationQuery(params)}`,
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

        // Get Student By ID
        getStudentById: builder.query<IStudent, string>({
            query: (id) => ({
                url: `/student/students/${id}`,
                method: "GET",
            }),
            providesTags: ["Student"],
        }),

        // Update Student
        updateStudent: builder.mutation<
            IStudent,
            { id: string; body: IStudentForm }
        >({
            query: ({ id, body }) => ({
                url: `/student/students/${id}`,
                method: "PUT",
                body,
            }),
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
    useLazyGetFilterStudentsQuery,
    useCreateStudentMutation,
    useCreateBulkStudentMutation,
    useGetStudentByIdQuery,
    useUpdateStudentMutation,
    useDeleteStudentMutation,
} = studentApi;
