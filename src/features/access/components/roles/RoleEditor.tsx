"use client";

import { Suspense, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

import { ConfirmDialog } from "@/components/common/overlay/ConfirmDialog";
import { ReusableTabs } from "@/components/common/tabs/ReusableTabs";
import { PageHeader } from "@/components/common/ui/PageHeader";
import { Skeleton } from "@/components/common/ui/Skeleton";
import { EmptyState, ErrorState } from "@/components/common/ui/States";
import { Form, FormField, FormTextarea } from "@/components/form";
import { useCreateAccessRoleMutation, useGetAccessRoleQuery, useGetAccessRolesQuery, useUpdateAccessRoleMutation } from "@/lib/api/accessApi";
import { ACCESS_CODES } from "../../access.codes";
import { roleDetailsSchema } from "../../access.schema";
import type { IAccessRoleDetail } from "../../access.types";
import { usePermissionCatalog } from "../../catalog";
import { showFormError } from "../../formErrors";
import { useAccess } from "../../useAccess";
import { useDraft, useUnsavedWarning } from "../../useDraft";
import { useSchoolScope } from "../../useSchoolScope";
import { PermissionPicker } from "../permissions/PermissionPicker";
import { SaveBar } from "../SaveBar";
import { RoleUsers } from "./RoleUsers";

interface IRoleDetails {
    name: string;
    description: string;
}

/** Creates a role, or edits the one with `id`. */
export function RoleEditor({ id }: { id?: string }) {
    const { data: role, error, isLoading, refetch } = useGetAccessRoleQuery(id!, { skip: !id });
    const { isSuperAdmin, tenantId, withSchool } = useSchoolScope();
    const catalog = usePermissionCatalog(tenantId);
    // A super admin can open any school's role, but its permissions must come from that school's list.
    const schoolRoles = useGetAccessRolesQuery({ tenantId }, { skip: !isSuperAdmin || !id });

    const failure = error ?? catalog.error ?? schoolRoles.error;

    if (failure)
        return (
            <ErrorState
                error={failure}
                onRetry={() => {
                    if (id) refetch();
                    catalog.refetch();
                }}
            />
        );
    if (isLoading || catalog.isLoading || schoolRoles.isLoading || (id && !role)) return <Skeleton rows={5} />;

    if (id && schoolRoles.data && !schoolRoles.data.some((item) => item.id === id))
        return (
            <EmptyState
                title="This role belongs to another school"
                description="Choose its school on the Roles screen, then open the role again."
                action={
                    <Link href={withSchool("/users/roles")} className="text-primary text-sm font-medium underline">
                        Go to Roles
                    </Link>
                }
            />
        );

    return <RoleForm key={`${tenantId ?? "own"}-${id ?? "new"}`} role={id ? role : undefined} catalog={catalog} />;
}

function RoleForm({ role, catalog }: { role?: IAccessRoleDetail; catalog: ReturnType<typeof usePermissionCatalog> }) {
    const router = useRouter();
    const { tenantId, withSchool } = useSchoolScope();
    const { can, hasFullAccess, roleIds } = useAccess();
    const [createRole, { isLoading: isCreating }] = useCreateAccessRoleMutation();
    const [updateRole, { isLoading: isUpdating }] = useUpdateAccessRoleMutation();
    const [leaving, setLeaving] = useState(false);

    const saved: IRoleDetails = { name: role?.name ?? "", description: role?.description ?? "" };
    const form = useForm<IRoleDetails>({ resolver: zodResolver(roleDetailsSchema), defaultValues: saved, values: saved, resetOptions: { keepDirtyValues: true }, mode: "onBlur" });

    // The server always adds the default permissions, so they are left out of the comparison.
    const permissions = useDraft((role?.permissions ?? []).filter((code) => !catalog.defaults.includes(code)));
    const dirty = form.formState.isDirty || permissions.dirty;
    useUnsavedWarning(dirty);

    const readOnlyReason = role?.isSystemRole
        ? "This is a system role. It cannot be changed; copy it to make your own version."
        : role && !hasFullAccess && roleIds.includes(role.id)
          ? "You cannot change a role that you have yourself."
          : !can(role ? ACCESS_CODES.updateRole : ACCESS_CODES.createRole)
            ? "You can look at this role but not change it."
            : undefined;

    const save = form.handleSubmit(async (values) => {
        const body = { name: values.name.trim(), description: values.description.trim(), permissions: [...new Set([...permissions.value, ...catalog.defaults])] };

        try {
            if (role) {
                await updateRole({ id: role.id, ...body }).unwrap();
                form.reset(values);
                toast.success(`Role ${body.name} was saved.`);
            } else {
                const created = await createRole({ ...body, tenantId }).unwrap();
                toast.success(`Role ${body.name} was created.`);
                router.replace(withSchool(`/users/roles/${created.id}`));
            }
        } catch (error) {
            showFormError(error, form.setError, ["name", "description"]);
        }
    });

    const discard = () => {
        form.reset(saved);
        permissions.reset();
        router.push(withSchool("/users/roles"));
    };

    const count = new Set([...permissions.value, ...catalog.defaults]).size;

    const editor = (
        <div className="space-y-4">
            <Form form={form} onSubmit={() => save()} noValidate className="border-border bg-card space-y-5 rounded-xl border p-4">
                <FormField<IRoleDetails> name="name" label="Role name" required autoComplete="off" disabled={!!readOnlyReason} />
                <FormTextarea<IRoleDetails> name="description" label="Description" disabled={!!readOnlyReason} />
            </Form>

            <h2 className="text-foreground text-lg font-bold">Permissions</h2>
            <PermissionPicker groups={catalog.groups} value={permissions.value} onChange={permissions.set} readOnlyReason={readOnlyReason} />

            {!readOnlyReason && (
                <SaveBar summary={`${count} selected`} dirty={dirty} saving={isCreating || isUpdating} saveLabel={role ? "Save role" : "Create role"} onSave={() => save()} onCancel={() => (dirty ? setLeaving(true) : discard())} />
            )}
        </div>
    );

    return (
        <div className="space-y-6">
            <Link
                href={withSchool("/users/roles")}
                onClick={(event) => {
                    if (!dirty) return;
                    event.preventDefault();
                    setLeaving(true);
                }}
                className="text-primary inline-flex items-center gap-1 text-sm font-medium"
            >
                <ArrowLeft aria-hidden="true" className="size-4" /> All roles
            </Link>

            <PageHeader title={role ? role.name : "New role"} description="Name the role, then tick what people with it are allowed to do." />

            {role ? (
                <Suspense fallback={<Skeleton />}>
                    <ReusableTabs
                        tabs={[
                            { value: "permissions", label: "Permissions", content: editor },
                            { value: "users", label: `Users (${role.users.length})`, content: <RoleUsers role={role} /> },
                        ]}
                    />
                </Suspense>
            ) : (
                editor
            )}

            {leaving && (
                <ConfirmDialog
                    open
                    title="Discard your changes?"
                    message={`Your unsaved changes to ${role?.name ?? "the new role"} will be lost.`}
                    confirmLabel="Discard changes"
                    onConfirm={discard}
                    onClose={() => setLeaving(false)}
                />
            )}
        </div>
    );
}
