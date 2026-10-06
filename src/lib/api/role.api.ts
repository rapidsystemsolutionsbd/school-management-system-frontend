import { IRole, IRoleForm, RoleListResponse } from "@/app/(dashboard)/users/roles/role.types";
import { baseApi } from "@/lib/api/baseApi";

export const roleApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getRoles: builder.query<RoleListResponse, void>({
            query: () => ({
                url: "/api/roles",
                method: "GET",
            }),
            providesTags: ["Role"],
        }),

        getRole: builder.query<IRole, string>({
            query: (id) => ({
                url: `/api/roles/${id}`,
                method: "GET",
            }),
            providesTags: (_result, _error, id) => [
                { type: "Role", id },
            ],
        }),

        createRole: builder.mutation<IRole, IRoleForm>({
            query: (body) => ({
                url: "/api/roles",
                method: "POST",
                body,
            }),
            invalidatesTags: ["Role"],
        }),

        updateRole: builder.mutation<
            IRole,
            { id: string; body: IRoleForm }
        >({
            query: ({ id, body }) => ({
                url: `/api/roles/${id}`,
                method: "PUT",
                body,
            }),
            invalidatesTags: (_result, _error, { id }) => [
                "Role",
                { type: "Role", id },
            ],
        }),

        deleteRole: builder.mutation<void, string>({
            query: (id) => ({
                url: `/api/roles/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Role"],
        }),
    }),
});

export const {
    useGetRolesQuery,
    useGetRoleQuery,
    useCreateRoleMutation,
    useUpdateRoleMutation,
    useDeleteRoleMutation,
} = roleApi;