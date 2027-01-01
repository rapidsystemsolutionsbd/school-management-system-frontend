"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { toast } from "react-toastify";

import { ReusableTabs } from "@/components/common/tabs/ReusableTabs";
import { Avatar } from "@/components/common/ui/Avatar";
import { Badge } from "@/components/common/ui/Badge";
import { Skeleton } from "@/components/common/ui/Skeleton";
import { EmptyState, ErrorState } from "@/components/common/ui/States";
import { getApiErrorMessage } from "@/lib/ApiErrorHandle";
import { useGetAccessRolesQuery, useGetAccessUserQuery, useSetUserPermissionsMutation, useSetUserRolesMutation } from "@/lib/api/accessApi";
import { ACCESS_CODES } from "../../access.codes";
import type { IAccessUserDetail } from "../../access.types";
import { usePermissionCatalog } from "../../catalog";
import { useSchoolScope } from "../../useSchoolScope";
import { useDraft, useUnsavedWarning } from "../../useDraft";
import { PermissionPicker, TYPE_TONES } from "../permissions/PermissionPicker";
import { SaveBar } from "../SaveBar";
import { RoleChips, StatusBadges } from "./UserBadges";
import { UserActionButtons } from "./UserActionButtons";
import { UserDrawer } from "./UserDrawer";
import { useUserActions } from "./useUserActions";
import { useUserRules } from "./userRules";

export function UserDetail({ id }: { id: string }) {
    const { data: user, error, isLoading, refetch } = useGetAccessUserQuery(id);

    if (error) return <ErrorState error={error} onRetry={refetch} />;
    if (isLoading || !user) return <Skeleton rows={4} />;

    return <UserDetailView key={user.id} user={user} />;
}

function UserDetailView({ user }: { user: IAccessUserDetail }) {
    const router = useRouter();
    const rules = useUserRules();
    const scope = useSchoolScope();
    const school = scope.scopeOf(user.tenantId);
    const actions = useUserActions(() => router.replace(scope.withSchool("/users")));
    const [editing, setEditing] = useState(false);
    const { can } = rules.access;

    const canReadRoles = can(ACCESS_CODES.viewRoles);
    const { currentData: roles = [], error: rolesError, isLoading: rolesLoading } = useGetAccessRolesQuery({ tenantId: school }, { skip: !canReadRoles });
    const catalog = usePermissionCatalog(school);

    const roleDraft = useDraft(user.roles.map((role) => role.id));
    const permissionDraft = useDraft(user.directPermissions);
    useUnsavedWarning(roleDraft.dirty || permissionDraft.dirty);

    const [saveRoles, { isLoading: isSavingRoles }] = useSetUserRolesMutation();
    const [savePermissions, { isLoading: isSavingPermissions }] = useSetUserPermissionsMutation();

    const rolesLocked = rules.ownAccess(user) ?? (can(ACCESS_CODES.setUserRoles) ? undefined : "You don't have access to change roles.");
    const permissionsLocked = rules.ownAccess(user) ?? (can(ACCESS_CODES.setUserPermissions) ? undefined : "You don't have access to change permissions.");

    const submit = async (save: () => Promise<unknown>, message: string) => {
        try {
            await save();
            toast.success(message);
        } catch (error) {
            getApiErrorMessage(error);
        }
    };

    const profile = (
        <dl className="border-border bg-card divide-border divide-y rounded-xl border">
            {[
                ["Full name", user.fullName],
                ["Email", user.email],
                ...(scope.isSuperAdmin ? [["School", user.schoolName]] : []),
                ["Status", <StatusBadges key="status" user={user} />],
                ["Roles", <RoleChips key="roles" roles={user.roles} />],
            ].map(([label, value]) => (
                <div key={String(label)} className="flex flex-col gap-1 p-4 sm:flex-row sm:items-center">
                    <dt className="text-muted w-40 shrink-0 text-sm">{label}</dt>
                    <dd className="text-foreground min-w-0 text-sm break-words">{value}</dd>
                </div>
            ))}
        </dl>
    );

    const rolesTab = !canReadRoles ? (
        <EmptyState title="You can't see the list of roles" description={`${user.fullName} has: ${user.roles.map((role) => role.name).join(", ") || "no role"}.`} />
    ) : rolesError ? (
        <ErrorState error={rolesError} />
    ) : rolesLoading ? (
        <Skeleton />
    ) : (
        <div className="space-y-3">
            {rolesLocked && <p className="bg-warning/10 text-foreground rounded-md p-3 text-sm">{rolesLocked}</p>}
            {roles.length === 0 ? (
                <EmptyState
                    title="No roles yet"
                    description="Create a role first, then give it to people."
                    action={
                        can(ACCESS_CODES.createRole) && (
                            <Link href={school ? `/users/roles/new?tenantId=${school}` : "/users/roles/new"} className="text-primary text-sm font-medium underline">
                                Create a role
                            </Link>
                        )
                    }
                />
            ) : (
                <ul className="border-border bg-card divide-border divide-y rounded-xl border">
                    {roles.map((role) => (
                        <li key={role.id}>
                            <label className="flex cursor-pointer items-start gap-3 p-4">
                                <input
                                    type="checkbox"
                                    checked={roleDraft.value.includes(role.id)}
                                    disabled={!!rolesLocked}
                                    onChange={(event) => roleDraft.set(event.target.checked ? [...roleDraft.value, role.id] : roleDraft.value.filter((roleId) => roleId !== role.id))}
                                    className="accent-primary mt-0.5 size-4 shrink-0"
                                />
                                <span className="min-w-0">
                                    <span className="text-foreground block text-sm font-medium break-words">{role.name}</span>
                                    <span className="text-muted block text-xs break-words">{role.description || `${role.permissionCount} permissions`}</span>
                                </span>
                            </label>
                        </li>
                    ))}
                </ul>
            )}
            {!rolesLocked && roles.length > 0 && (
                <SaveBar
                    summary={`${roleDraft.value.length} selected`}
                    dirty={roleDraft.dirty}
                    saving={isSavingRoles}
                    saveLabel="Save roles"
                    onSave={() => submit(() => saveRoles({ id: user.id, roleIds: roleDraft.value }).unwrap(), `Roles of ${user.fullName} saved.`)}
                    onCancel={roleDraft.reset}
                />
            )}
        </div>
    );

    const catalogState = catalog.error ? <ErrorState error={catalog.error} onRetry={catalog.refetch} /> : catalog.isLoading ? <Skeleton /> : null;

    const extraTab = catalogState ?? (
        <div className="space-y-3">
            <p className="text-muted text-sm">Permissions given to {user.fullName} on top of their roles.</p>
            <PermissionPicker groups={catalog.groups} value={permissionDraft.value} onChange={permissionDraft.set} readOnlyReason={permissionsLocked} />
            {!permissionsLocked && (
                <SaveBar
                    summary={`${permissionDraft.value.length} extra selected`}
                    dirty={permissionDraft.dirty}
                    saving={isSavingPermissions}
                    saveLabel="Save permissions"
                    onSave={() => submit(() => savePermissions({ id: user.id, permissions: permissionDraft.value }).unwrap(), `Permissions of ${user.fullName} saved.`)}
                    onCancel={permissionDraft.reset}
                />
            )}
        </div>
    );

    const effective = new Set(user.effectivePermissions);
    const direct = new Set(user.directPermissions);
    const effectiveGroups = catalog.groups.map((group) => ({ ...group, permissions: group.permissions.filter((item) => effective.has(item.code)) })).filter((group) => group.permissions.length > 0);

    const effectiveTab =
        catalogState ??
        (effectiveGroups.length === 0 ? (
            <EmptyState title="Nothing yet" description={`Give ${user.fullName} a role to let them do something.`} />
        ) : (
            <div className="space-y-3">
                {user.isSchoolAdmin && <p className="bg-warning/10 text-foreground rounded-md p-3 text-sm">{user.fullName} is a School Admin and can do everything in this school.</p>}
                {effectiveGroups.map((group) => (
                    <section key={group.group} className="border-border bg-card rounded-xl border">
                        <h3 className="border-border text-foreground border-b p-3 text-sm font-semibold">{group.group}</h3>
                        <ul className="divide-border divide-y">
                            {group.permissions.map((item) => (
                                <li key={`${group.group}-${item.code}-${item.name}`} className="flex flex-wrap items-center gap-2 px-3 py-2.5">
                                    <span className="text-foreground min-w-0 flex-1 text-sm break-words">{item.name}</span>
                                    <Badge tone={TYPE_TONES[item.type]}>{item.type}</Badge>
                                    <Badge>{item.isDefault ? "Always included" : direct.has(item.code) ? "Direct" : user.isSchoolAdmin ? "School Admin" : "From role"}</Badge>
                                </li>
                            ))}
                        </ul>
                    </section>
                ))}
            </div>
        ));

    return (
        <div className="space-y-6">
            <Link href={scope.withSchool("/users")} className="text-primary inline-flex items-center gap-1 text-sm font-medium">
                <ArrowLeft aria-hidden="true" className="size-4" /> All users
            </Link>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-3">
                    <Avatar name={user.fullName} />
                    <div className="min-w-0">
                        <h1 className="text-foreground text-2xl font-bold tracking-tight break-words">{user.fullName}</h1>
                        <p className="text-muted text-sm">See and change what this person can do.</p>
                    </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                    <UserActionButtons user={user} rules={rules} actions={actions} onEdit={() => setEditing(true)} />
                </div>
            </div>

            <Suspense fallback={<Skeleton />}>
                <ReusableTabs
                    tabs={[
                        { value: "profile", label: "Profile", content: profile },
                        { value: "roles", label: "Roles", content: rolesTab },
                        { value: "permissions", label: "Extra Permissions", content: extraTab },
                        { value: "effective", label: "What this user can do", content: effectiveTab },
                    ]}
                />
            </Suspense>

            {editing && <UserDrawer user={user} onClose={() => setEditing(false)} />}
            {actions.dialogs}
        </div>
    );
}
