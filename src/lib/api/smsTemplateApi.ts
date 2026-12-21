


import { baseApi } from "@/lib/api/baseApi";
import { IApiPaginationRequest, IApiResponse } from "../api.types";
import { buildPaginationQuery } from "../apiQueryBuilder";
import { ISmsTemplate, ISmsTemplateForm } from "@/app/(dashboard)/students-attendance/config/SMS/smsTemplate.types";

export const smsTemplateApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({

        // Get All SMS Templates
        getAllSmsTemplates: builder.query<
            IApiResponse<ISmsTemplate[]>,
            IApiPaginationRequest | void
        >({
            query: (params) => ({
                url: `/communication/sms-templates${buildPaginationQuery(params)}`,
                method: "GET",
            }),
            providesTags: ["SmsTemplate"],
        }),

        // Create SMS Template
        createSmsTemplate: builder.mutation<
            ISmsTemplate,
            ISmsTemplateForm
        >({
            query: (body) => ({
                url: "/communication/sms-templates",
                method: "POST",
                body,
            }),
            invalidatesTags: ["SmsTemplate"],
        }),

        // Get SMS Template By ID
        getSmsTemplateById: builder.query<ISmsTemplate, string>({
            query: (id) => ({
                url: `/communication/sms-templates/${id}`,
                method: "GET",
            }),
            providesTags: ["SmsTemplate"],
        }),

        // Update SMS Template
        updateSmsTemplate: builder.mutation<
            ISmsTemplate,
            { id: string; body: ISmsTemplateForm }
        >({
            query: ({ id, body }) => ({
                url: `/communication/sms-templates/${id}`,
                method: "PUT",
                body,
            }),
            invalidatesTags: ["SmsTemplate"],
        }),

        // Delete SMS Template
        deleteSmsTemplate: builder.mutation<void, string>({
            query: (id) => ({
                url: `/communication/sms-templates/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["SmsTemplate"],
        }),

    }),
});

export const {
    useGetAllSmsTemplatesQuery,
    useCreateSmsTemplateMutation,
    useGetSmsTemplateByIdQuery,
    useUpdateSmsTemplateMutation,
    useDeleteSmsTemplateMutation,
} = smsTemplateApi;
