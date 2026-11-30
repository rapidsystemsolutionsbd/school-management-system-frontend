
import { IClassSetup } from "@/app/(dashboard)/configuration/class-setup/class-setup.types";
import { baseApi } from "./baseApi";

// ==================== TYPES ====================

export interface IAdmissionVerificationRequest {
    brn: number;
    dob: string;
}

export interface IAdmissionVerificationResponse {
    isExisting: boolean;
}

export interface IAdmissionApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}

// Replace unknown with your actual backend DTO interfaces.
export type IStudentAdmission = unknown;
export type IAdmitStudentRequest = unknown;
export type IAdmitStudentResponse = unknown;

// ==================== API ====================

export const admissionApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({

        // GET: All Student Admissions
        getAllAdmissions: builder.query<
            IAdmissionApiResponse<IStudentAdmission[]>,
            void
        >({
            query: () => ({
                url: "/student/admissions",
                method: "GET",
            }),
            providesTags: ["StudentAdmission"],
        }),

        // GET: Student Admission By ID
        getAdmissionById: builder.query<
            IAdmissionApiResponse<IStudentAdmission>,
            string
        >({
            query: (id) => ({
                url: `/student/admissions/${id}`,
                method: "GET",
            }),
            providesTags: ["StudentAdmission"],
        }),

        // POST: Admit Student
        admitStudent: builder.mutation<
            IAdmissionApiResponse<IAdmitStudentResponse>,
            IAdmitStudentRequest
        >({
            query: (body) => ({
                url: "/student/admissions/admit",
                method: "POST",
                body,
            }),
            invalidatesTags: ["StudentAdmission"],
        }),

        // POST: Verify Student Admission Login
        verifyAdmission: builder.mutation<
            IAdmissionVerificationResponse,
            IAdmissionVerificationRequest
        >({
            query: (body) => ({
                url: "/student/admissions/studentAdmission-login",
                method: "POST",
                body,
            }),
        }),

        getAllPublicClasses: builder.query<IClassSetup[], void>({
            query: () => ({
                url: "student/admissions/classes",
                method: "GET",
            }),
            providesTags: ["Class"],
        }),

    }),
});

// ==================== HOOKS ====================

export const {
    useGetAllAdmissionsQuery,
    useGetAdmissionByIdQuery,
    useAdmitStudentMutation,
    useVerifyAdmissionMutation,
    useGetAllPublicClassesQuery
} = admissionApi;
