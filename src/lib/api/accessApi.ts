import type {
    IAccessRole,
    IAccessRoleDetail,
    IAccessUser,
    IAccessUserCreate,
    IAccessUserDetail,
    IAccessUserQuery,
    IAccessUserUpdate,
    ICustomPermissionForm,
    IMyAccess,
    IPermissionGroup,
    IPermissionItem,
    IRoleSave,
} from "@/features/access/access.types";
import { baseApi } from "@/lib/api/baseApi";
import type { IApiResponse, IPagination } from "../api.types";
import { buildQueryString } from "../apiQueryBuilder";

const items = <T>(response: IApiResponse<T>) => response.items;

// A change to a role or user can change what anyone may do, including the signed-in user.
const CHANGED = ["AccessRole", "AccessUser", "MyAccess"] as const;
// After a delete only the lists are reloaded, so the deleted record is not asked for again.
const ROLE_LIST = { type: "AccessRole", id: "LIST" } as const;
const USER_LIST = { type: "AccessUser", id: "LIST" } as const;

export const accessApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getPermissionCatalog: builder.query<IPermissionGroup[], void>({
            query: () => "/access/permissions",
            transformResponse: items<IPermissionGroup[]>,
            providesTags: ["Permission"],
        }),
        createPermission: builder.mutation<IApiResponse<IPermissionItem>, ICustomPermissionForm>({
            query: (body) => ({ url: "/access/permissions", method: "POST", body }),
            invalidatesTags: ["Permission", "MyAccess"],
        }),
        getMyAccess: builder.query<IMyAccess, void>({
            query: () => "/access/my-access",
            transformResponse: items<IMyAccess>,
            providesTags: ["MyAccess", "Auth"],
        }),
        changeMyPassword: builder.mutation<void, { currentPassword: string; newPassword: string }>({
            query: (body) => ({ url: "/access/my-password", method: "POST", body }),
        }),

        getAccessRoles: builder.query<IAccessRole[], void>({
            query: () => "/access/roles",
            transformResponse: items<IAccessRole[]>,
            providesTags: ["AccessRole", ROLE_LIST],
        }),
        getAccessRole: builder.query<IAccessRoleDetail, string>({
            query: (id) => `/access/roles/${id}`,
            transformResponse: items<IAccessRoleDetail>,
            providesTags: (_result, _error, id) => [{ type: "AccessRole", id }],
        }),
        createAccessRole: builder.mutation<IAccessRoleDetail, IRoleSave>({
            query: (body) => ({ url: "/access/roles", method: "POST", body }),
            transformResponse: items<IAccessRoleDetail>,
            invalidatesTags: [...CHANGED],
        }),
        updateAccessRole: builder.mutation<IAccessRoleDetail, IRoleSave & { id: string }>({
            query: ({ id, ...body }) => ({ url: `/access/roles/${id}`, method: "PUT", body }),
            transformResponse: items<IAccessRoleDetail>,
            invalidatesTags: [...CHANGED],
        }),
        copyAccessRole: builder.mutation<IAccessRoleDetail, { id: string; name: string }>({
            query: ({ id, name }) => ({ url: `/access/roles/${id}/copy`, method: "POST", body: { name } }),
            transformResponse: items<IAccessRoleDetail>,
            invalidatesTags: [...CHANGED],
        }),
        deleteAccessRole: builder.mutation<void, string>({
            query: (id) => ({ url: `/access/roles/${id}`, method: "DELETE" }),
            invalidatesTags: [ROLE_LIST, "MyAccess"],
        }),
        addRoleUsers: builder.mutation<void, { id: string; userIds: string[] }>({
            query: ({ id, userIds }) => ({ url: `/access/roles/${id}/users`, method: "POST", body: { userIds } }),
            invalidatesTags: [...CHANGED],
        }),
        removeRoleUser: builder.mutation<void, { id: string; userId: string }>({
            query: ({ id, userId }) => ({ url: `/access/roles/${id}/users/${userId}`, method: "DELETE" }),
            invalidatesTags: [...CHANGED],
        }),

        getAccessUsers: builder.query<{ items: IAccessUser[]; pagination: IPagination }, IAccessUserQuery>({
            query: (params) => `/access/users${buildQueryString({ ...params })}`,
            transformResponse: (response: IApiResponse<IAccessUser[]>) => ({ items: response.items, pagination: response.pagination }),
            providesTags: ["AccessUser", USER_LIST],
        }),
        getAccessUser: builder.query<IAccessUserDetail, string>({
            query: (id) => `/access/users/${id}`,
            transformResponse: items<IAccessUserDetail>,
            providesTags: (_result, _error, id) => [{ type: "AccessUser", id }],
        }),
        createAccessUser: builder.mutation<IAccessUserDetail, IAccessUserCreate>({
            query: (body) => ({ url: "/access/users", method: "POST", body }),
            transformResponse: items<IAccessUserDetail>,
            invalidatesTags: [...CHANGED],
        }),
        updateAccessUser: builder.mutation<void, IAccessUserUpdate & { id: string }>({
            query: ({ id, ...body }) => ({ url: `/access/users/${id}`, method: "PUT", body }),
            invalidatesTags: [...CHANGED],
        }),
        setUserRoles: builder.mutation<void, { id: string; roleIds: string[] }>({
            query: ({ id, roleIds }) => ({ url: `/access/users/${id}/roles`, method: "PUT", body: { roleIds } }),
            invalidatesTags: [...CHANGED],
        }),
        setUserPermissions: builder.mutation<void, { id: string; permissions: string[] }>({
            query: ({ id, permissions }) => ({ url: `/access/users/${id}/permissions`, method: "PUT", body: { permissions } }),
            invalidatesTags: [...CHANGED],
        }),
        resetUserPassword: builder.mutation<void, { id: string; newPassword: string }>({
            query: ({ id, newPassword }) => ({ url: `/access/users/${id}/reset-password`, method: "POST", body: { newPassword } }),
        }),
        deleteAccessUser: builder.mutation<void, string>({
            query: (id) => ({ url: `/access/users/${id}`, method: "DELETE" }),
            invalidatesTags: [USER_LIST, "AccessRole"],
        }),
    }),
});

export const {
    useGetPermissionCatalogQuery,
    useCreatePermissionMutation,
    useGetMyAccessQuery,
    useChangeMyPasswordMutation,
    useGetAccessRolesQuery,
    useGetAccessRoleQuery,
    useCreateAccessRoleMutation,
    useUpdateAccessRoleMutation,
    useCopyAccessRoleMutation,
    useDeleteAccessRoleMutation,
    useAddRoleUsersMutation,
    useRemoveRoleUserMutation,
    useGetAccessUsersQuery,
    useGetAccessUserQuery,
    useCreateAccessUserMutation,
    useUpdateAccessUserMutation,
    useSetUserRolesMutation,
    useSetUserPermissionsMutation,
    useResetUserPasswordMutation,
    useDeleteAccessUserMutation,
} = accessApi;
