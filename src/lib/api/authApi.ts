
import { IAuthResponse, ILoginRequest } from "@/features/auth/auth.types";
import { baseApi } from "@/lib/api/baseApi";

export const authApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({

        logout: builder.mutation<void, void>({
            query: () => ({
                url: "/auth/logout",
                method: "POST",
            }),
        }),


        login: builder.mutation<IAuthResponse, ILoginRequest>({
            query: (body) => ({
                url: "/auth/login",
                method: "POST",
                body,
            }),
            invalidatesTags: ["Auth"],
        }),

        getMe: builder.query<IAuthResponse, void>({
            query: () => ({
                url: "/auth/me",
                method: "GET",
            }),
            providesTags: ["Auth"],
        }),
    }),
});

export const {
    useLoginMutation,
    useLogoutMutation,
    useGetMeQuery,
} = authApi;
