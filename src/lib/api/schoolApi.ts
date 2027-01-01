import { baseApi } from "@/lib/api/baseApi";
import type { IApiResponse } from "../api.types";

export interface ISchoolProfileForm {
    name: string;
    eiin: string;
    location: string;
    instituteHeadName: string;
    email: string;
    phone: string;
    website: string;
}

export interface ISchoolProfile extends Record<keyof Omit<ISchoolProfileForm, "name">, string | null> {
    id: string;
    name: string;
    subdomain: string;
    plan: string;
    logo: string | null;
    instituteHeadSign: string | null;
}

export type SchoolImage = "logo" | "head-sign";

/** The signed-in user's own school. No id is ever sent. */
export const schoolApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getSchool: builder.query<ISchoolProfile, void>({
            query: () => "/school",
            transformResponse: (response: IApiResponse<ISchoolProfile>) => response.items,
            providesTags: ["School"],
        }),
        // "Auth" reloads the signed-in user, which carries the school's name and logo.
        updateSchool: builder.mutation<void, ISchoolProfileForm>({
            query: (body) => ({ url: "/school", method: "PUT", body }),
            invalidatesTags: ["School", "Auth", "Tenant"],
        }),
        uploadSchoolImage: builder.mutation<void, { kind: SchoolImage; file: File }>({
            query: ({ kind, file }) => {
                const body = new FormData();
                body.append("file", file);

                return { url: `/school/${kind}`, method: "POST", body };
            },
            invalidatesTags: ["School", "Auth", "Tenant"],
        }),
    }),
});

export const { useGetSchoolQuery, useUpdateSchoolMutation, useUploadSchoolImageMutation } = schoolApi;

/** Uploaded images come back as a path on the API server. */
export const apiFileUrl = (path?: string | null) => (path ? new URL(path, process.env.NEXT_PUBLIC_API_URL).toString() : null);
