import { baseApi } from "./baseApi";

export interface IAdmissionVerificationRequest {
    brn: number;
    dob: string;
}

export interface IAdmissionVerificationResponse {
    isSubmitted: boolean;
}

export const admissionApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        verifyAdmission: builder.mutation<
            {
                success: boolean;
                message: string;
                data: IAdmissionVerificationResponse;
            },
            IAdmissionVerificationRequest
        >({
            query: (body) => ({
                url: "/student/admissions/studentAdmissionLogin",
                method: "POST",
                body,
            }),
        }),
    }),
});

export const { useVerifyAdmissionMutation } = admissionApi;