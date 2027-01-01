"use client";

import { Suspense, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Copy, Eye, Pencil, ShieldCheck, Trash2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

import { Button } from "@/components/common/buttons";
import { ConfirmDialog } from "@/components/common/overlay/ConfirmDialog";
import { Modal, ModalBody, ModalFooter } from "@/components/common/overlay/Modal";
import { ReusableTabs } from "@/components/common/tabs/ReusableTabs";
import { ActionButton } from "@/components/common/ui/ActionButton";
import { Badge } from "@/components/common/ui/Badge";
import { PageHeader } from "@/components/common/ui/PageHeader";
import { Skeleton } from "@/components/common/ui/Skeleton";
import { EmptyState, ErrorState } from "@/components/common/ui/States";
import { Form, FormField } from "@/components/form";
import { getApiErrorMessage } from "@/lib/ApiErrorHandle";
import { useCopyAccessRoleMutation, useDeleteAccessRoleMutation, useGetAccessRolesQuery } from "@/lib/api/accessApi";
import { ACCESS_CODES } from "../../access.codes";
import { roleDetailsSchema } from "../../access.schema";
import type { IAccessRole } from "../../access.types";
import { showFormError } from "../../formErrors";
import { useAccess } from "../../useAccess";
import { useSchoolScope } from "../../useSchoolScope";
import { SchoolSelect } from "../SchoolSelect";
import { ApiList } from "./ApiList";

export function RolesList() {
    const { tenantId } = useSchoolScope();

    // A new school never shows the previous school's roles.
    return <SchoolRoles key={tenantId ?? "platform"} />;
}

function SchoolRoles() {
    const router = useRouter();
    const { tenantId, withSchool } = useSchoolScope();
    const { can, hasFullAccess, roleIds } = useAccess();
    const { data: roles, error, isLoading, refetch } = useGetAccessRolesQuery({ tenantId });
    const [copying, setCopying] = useState<IAccessRole | null>(null);
    const [deleting, setDeleting] = useState<IAccessRole | null>(null);
    const [deleteRole, { isLoading: isDeleting }] = useDeleteAccessRoleMutation();

    const remove = async (role: IAccessRole) => {
        try {
            await deleteRole(role.id).unwrap();
            toast.success(`Role ${role.name} was deleted.`);
            setDeleting(null);
        } catch (error) {
            getApiErrorMessage(error);
        }
    };

    const newButton = can(ACCESS_CODES.createRole) && <Button onClick={() => router.push(withSchool("/users/roles/new"))}>New role</Button>;

    const cards = (
        <>
            {error ? (
                <ErrorState error={error} onRetry={refetch} />
            ) : isLoading || !roles ? (
                <Skeleton rows={4} />
            ) : roles.length === 0 ? (
                <EmptyState icon={ShieldCheck} title="No roles yet" description="Create your first role, then give it to people." action={newButton} />
            ) : (
                <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {roles.map((role) => {
                        // Users who aren't admins can't change a role they have themselves.
                        const editable = can(ACCESS_CODES.updateRole) && !role.isSystemRole && (hasFullAccess || !roleIds.includes(role.id));

                        return (
                            <li key={role.id} className="border-border bg-card flex flex-col gap-3 rounded-xl border p-4">
                                <div className="flex items-start justify-between gap-2">
                                    <h2 className="min-w-0">
                                        <Link href={withSchool(`/users/roles/${role.id}`)} className="text-foreground hover:text-primary focus-visible:ring-ring rounded-sm font-semibold break-words focus-visible:ring-2 focus-visible:outline-none">
                                            {role.name}
                                        </Link>
                                    </h2>
                                    {role.isSystemRole && <Badge tone="warning">System role</Badge>}
                                </div>
                                <p className="text-muted flex-1 text-sm break-words">{role.description || "No description."}</p>
                                <div className="flex flex-wrap gap-2">
                                    <Badge tone="primary">
                                        {role.userCount} {role.userCount === 1 ? "user" : "users"}
                                    </Badge>
                                    <Badge>
                                        {role.permissionCount} {role.permissionCount === 1 ? "permission" : "permissions"}
                                    </Badge>
                                </div>
                                <div className="border-border flex justify-end gap-1 border-t pt-2">
                                    <ActionButton label={`${editable ? "Edit" : "View"} ${role.name}`} icon={editable ? Pencil : Eye} onClick={() => router.push(withSchool(`/users/roles/${role.id}`))} />
                                    {can(ACCESS_CODES.copyRole) && <ActionButton label={`Copy ${role.name}`} icon={Copy} tone="info" onClick={() => setCopying(role)} />}
                                    {can(ACCESS_CODES.deleteRole) && (
                                        <ActionButton
                                            label={`Delete ${role.name}`}
                                            icon={Trash2}
                                            tone="danger"
                                            onClick={() => setDeleting(role)}
                                            disabledReason={
                                                role.isSystemRole
                                                    ? "A system role cannot be deleted."
                                                    : role.userCount > 0
                                                      ? `${role.userCount} ${role.userCount === 1 ? "user has" : "users have"} this role. Remove it from them first.`
                                                      : undefined
                                            }
                                        />
                                    )}
                                </div>
                            </li>
                        );
                    })}
                </ul>
            )}
        </>
    );

    return (
        <div className="space-y-6">
            <PageHeader title="Roles" description="A role is a named set of permissions, such as Teacher or Accountant. Give it to people instead of picking permissions one by one." action={newButton} />
            <SchoolSelect />

            {can(ACCESS_CODES.viewEndpoints) ? (
                <Suspense fallback={<Skeleton rows={4} />}>
                    <ReusableTabs
                        tabs={[
                            { value: "roles", label: "Roles", content: cards },
                            { value: "api", label: "API list", content: <ApiList tenantId={tenantId} /> },
                        ]}
                    />
                </Suspense>
            ) : (
                cards
            )}

            {copying && <CopyRoleModal role={copying} onClose={() => setCopying(null)} />}
            {deleting && (
                <ConfirmDialog
                    open
                    title={`Delete the role ${deleting.name}?`}
                    message={`The role ${deleting.name} and its permission list are removed for good.`}
                    confirmLabel="Delete role"
                    loading={isDeleting}
                    onConfirm={() => remove(deleting)}
                    onClose={() => setDeleting(null)}
                />
            )}
        </div>
    );
}

const copySchema = roleDetailsSchema.pick({ name: true });

function CopyRoleModal({ role, onClose }: { role: IAccessRole; onClose: () => void }) {
    const router = useRouter();
    const { withSchool } = useSchoolScope();
    const [copyRole, { isLoading }] = useCopyAccessRoleMutation();
    const form = useForm<{ name: string }>({ resolver: zodResolver(copySchema), defaultValues: { name: `${role.name} copy`.slice(0, 100) } });

    const onSubmit = async ({ name }: { name: string }) => {
        try {
            const copy = await copyRole({ id: role.id, name: name.trim() }).unwrap();
            toast.success(`Role ${copy.name} was created.`);
            router.push(withSchool(`/users/roles/${copy.id}`));
        } catch (error) {
            showFormError(error, form.setError, ["name"]);
        }
    };

    return (
        <Modal open onClose={onClose} title={`Copy ${role.name}`} description="The new role starts with the same permissions and no users.">
            <Form form={form} onSubmit={onSubmit} noValidate className="flex min-h-0 flex-col">
                <ModalBody>
                    <FormField<{ name: string }> name="name" label="Name of the new role" required autoComplete="off" />
                </ModalBody>
                <ModalFooter>
                    <Button type="cancel" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button type="submit" loading={isLoading}>
                        Copy role
                    </Button>
                </ModalFooter>
            </Form>
        </Modal>
    );
}
