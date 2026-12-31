"use client";

import { useDeferredValue, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Users } from "lucide-react";
import { FormProvider, useForm, useWatch } from "react-hook-form";

import { Button } from "@/components/common/buttons";
import { DataTable, type TableColumn } from "@/components/common/tables";
import { Avatar } from "@/components/common/ui/Avatar";
import { PageHeader } from "@/components/common/ui/PageHeader";
import { Skeleton } from "@/components/common/ui/Skeleton";
import { EmptyState, ErrorState } from "@/components/common/ui/States";
import { FormField, FormSelect } from "@/components/form";
import { useGetAccessRolesQuery, useGetAccessUsersQuery } from "@/lib/api/accessApi";
import { ACCESS_CODES } from "../../access.codes";
import type { IAccessUser } from "../../access.types";
import { RoleChips, StatusBadges } from "./UserBadges";
import { UserActionButtons } from "./UserActionButtons";
import { UserDrawer } from "./UserDrawer";
import { useUserActions } from "./useUserActions";
import { useUserRules } from "./userRules";

interface IUserFilters {
    search: string;
    roleId: string;
    status: string;
}

const STATUS_OPTIONS = [
    { id: "active", name: "Active" },
    { id: "blocked", name: "Blocked" },
];

export function UsersList() {
    const router = useRouter();
    const rules = useUserRules();
    const actions = useUserActions();
    const { can } = rules.access;

    const form = useForm<IUserFilters>({ defaultValues: { search: "", roleId: "", status: "" } });
    const { search = "", roleId = "", status = "" } = useWatch({ control: form.control });
    const deferredSearch = useDeferredValue(search.trim());

    const [pageSize, setPageSize] = useState(20);
    const filterKey = `${deferredSearch}|${roleId}|${status}`;
    const [paging, setPaging] = useState({ key: filterKey, page: 1 });
    const page = paging.key === filterKey ? paging.page : 1;
    const setPage = (next: number) => setPaging({ key: filterKey, page: next });

    const { data: roles = [] } = useGetAccessRolesQuery(undefined, { skip: !can(ACCESS_CODES.viewRoles) });
    const { data, error, isLoading, isFetching, refetch } = useGetAccessUsersQuery({
        page,
        pageSize,
        search: deferredSearch || undefined,
        roleId: roleId || undefined,
        isActive: status ? status === "active" : undefined,
    });

    // Deleting the last row of the last page leaves us past the end.
    if (data && !isFetching && page > 1 && data.items.length === 0) setPage(Math.max(data.pagination.totalPages, 1));

    const [drawer, setDrawer] = useState<{ user?: IAccessUser } | null>(null);
    const filtered = !!(search || roleId || status);

    const buttons = (user: IAccessUser) => <UserActionButtons user={user} rules={rules} actions={actions} onView={() => router.push(`/users/${user.id}`)} onEdit={() => setDrawer({ user })} />;

    const identity = (user: IAccessUser) => (
        <div className="flex min-w-0 items-center gap-3">
            <Avatar name={user.fullName} />
            <div className="min-w-0">
                {can(ACCESS_CODES.viewUser) ? (
                    <Link href={`/users/${user.id}`} className="text-foreground hover:text-primary focus-visible:ring-ring block truncate rounded-sm font-semibold focus-visible:ring-2 focus-visible:outline-none">
                        {user.fullName}
                    </Link>
                ) : (
                    <p className="text-foreground truncate font-semibold">{user.fullName}</p>
                )}
                <p className="text-muted truncate text-xs">{user.email}</p>
            </div>
        </div>
    );

    const columns: TableColumn<IAccessUser>[] = [
        { key: "fullName", header: "User", render: (_value, user) => <div className="w-44 xl:w-64 2xl:w-96">{identity(user)}</div> },
        { key: "roles", header: "Roles", render: (_value, user) => <div className="w-28 xl:w-40 2xl:w-64"><RoleChips roles={user.roles} /></div> },
        { key: "isActive", header: "Status", render: (_value, user) => <div className="w-28 xl:w-40 2xl:w-64"><StatusBadges user={user} /></div> },
    ];

    const addButton = can(ACCESS_CODES.createUser) && <Button onClick={() => setDrawer({})}>Add user</Button>;

    return (
        <div className="space-y-6">
            <PageHeader title="Users" description="The people who can sign in to your school, and what role each one has." action={addButton} />

            <FormProvider {...form}>
                <form role="search" onSubmit={(event) => event.preventDefault()} className="border-border bg-card grid grid-cols-1 gap-5 rounded-xl border p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
                    <div className="sm:col-span-2">
                        <FormField<IUserFilters> name="search" label="Search by name or email" type="search" autoComplete="off" />
                    </div>
                    {can(ACCESS_CODES.viewRoles) && <FormSelect<IUserFilters> name="roleId" label="Role" placeholder="All roles" options={roles} autoSelectSingle={false} />}
                    <FormSelect<IUserFilters> name="status" label="Status" placeholder="Any status" options={STATUS_OPTIONS} autoSelectSingle={false} />
                </form>
            </FormProvider>

            {error ? (
                <ErrorState error={error} onRetry={refetch} />
            ) : isLoading || !data ? (
                <Skeleton rows={5} />
            ) : data.pagination.totalCount === 0 ? (
                <EmptyState
                    icon={Users}
                    title={filtered ? "No users match" : "No users yet"}
                    description={filtered ? "Try another search or clear the filters." : "Add the first person who should be able to sign in."}
                    action={
                        filtered ? (
                            <Button type="search" onClick={() => form.reset()}>
                                Clear filters
                            </Button>
                        ) : (
                            addButton
                        )
                    }
                />
            ) : (
                <div aria-busy={isFetching}>
                    <DataTable<IAccessUser>
                        data={data.items}
                        columns={columns}
                        rowKey="id"
                        rowActions={buttons}
                        mobileCard={(user) => (
                            <div className="space-y-3">
                                {identity(user)}
                                <StatusBadges user={user} />
                                <RoleChips roles={user.roles} />
                                <div className="flex flex-wrap gap-1">{buttons(user)}</div>
                            </div>
                        )}
                        pagination={{
                            ...data.pagination,
                            page,
                            pageSize,
                            onPageChange: setPage,
                            onPageSizeChange: (size) => {
                                setPageSize(size);
                                setPage(1);
                            },
                        }}
                    />
                </div>
            )}

            {drawer && <UserDrawer user={drawer.user} onClose={() => setDrawer(null)} />}
            {actions.dialogs}
        </div>
    );
}
