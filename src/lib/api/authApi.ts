import { baseApi } from "./baseApi";

import type { IApiResponse } from "@/types/api";
import type {
    ILoginRequest,
    ILoginResponse,
} from "@/types/auth";

export const authApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        login: builder.mutation<
            IApiResponse<ILoginResponse>,
            ILoginRequest
        >({
            query: (credentials) => ({
                url: "/auth/login",
                method: "POST",
                body: credentials,
            }),
            invalidatesTags: ["Auth"],
        }),
    }),
});

export const {
    useLoginMutation,
} = authApi;