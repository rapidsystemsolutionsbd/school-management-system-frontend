

import { baseApi } from "@/lib/api/baseApi";
import type {
    IApiPaginationRequest,
    IApiResponse,
} from "../api.types";

import { buildPaginationQuery } from "../apiQueryBuilder";

import { ICreateBulkStudentRequest, ICreateStudentResponse } from "@/app/(dashboard)/students/registration/student.types";
import { StudentExcelFormValues } from "@/app/(dashboard)/students/excelInput/student.schema";
import { IStudent } from "@/app/(dashboard)/students/update/student.type";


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
    useGetStudentByIdQuery,
    useCreateStudentMutation,
    useCreateBulkStudentMutation,
    useCreateStudentByExcelMutation,
    useUpdateStudentMutation,
    useDeleteStudentMutation,
} = studentApi;
