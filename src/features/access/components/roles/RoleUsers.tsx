"use client";

import { useDeferredValue, useState } from "react";
import { UserMinus, Users } from "lucide-react";
import { toast } from "react-toastify";

import { Button } from "@/components/common/buttons";
import { ConfirmDialog } from "@/components/common/overlay/ConfirmDialog";
import { Modal, ModalBody, ModalFooter } from "@/components/common/overlay/Modal";
import { ActionButton } from "@/components/common/ui/ActionButton";
import { Avatar } from "@/components/common/ui/Avatar";
import { Skeleton } from "@/components/common/ui/Skeleton";
import { EmptyState, ErrorState } from "@/components/common/ui/States";
import { getApiErrorMessage } from "@/lib/ApiErrorHandle";
import { useAddRoleUsersMutation, useGetAccessUsersQuery, useRemoveRoleUserMutation } from "@/lib/api/accessApi";
import { ACCESS_CODES } from "../../access.codes";
import type { IAccessRoleDetail, IUserRef } from "../../access.types";
import { useAccess } from "../../useAccess";
import { useSchoolScope } from "../../useSchoolScope";

export function RoleUsers({ role }: { role: IAccessRoleDetail }) {
    const { can, hasFullAccess, userId } = useAccess();
    const [adding, setAdding] = useState(false);
    const [removing, setRemoving] = useState<IUserRef | null>(null);
    const [removeUser, { isLoading: isRemoving }] = useRemoveRoleUserMutation();

    const remove = async (user: IUserRef) => {
        try {
            await removeUser({ id: role.id, userId: user.id }).unwrap();
            toast.success(`${user.fullName} no longer has the role ${role.name}.`);
            setRemoving(null);
        } catch (error) {
            getApiErrorMessage(error);
        }
    };

    const addButton = can(ACCESS_CODES.addRoleUsers) && can(ACCESS_CODES.viewUsers) && <Button onClick={() => setAdding(true)}>Add users</Button>;

    return (
        <div className="space-y-3">
            {role.users.length === 0 ? (
                <EmptyState icon={Users} title="Nobody has this role yet" description="Add the people who should get these permissions." action={addButton} />
            ) : (
                <>
                    <div className="flex justify-end">{addButton}</div>
                    <ul className="border-border bg-card divide-border divide-y rounded-xl border">
                        {role.users.map((user) => (
                            <li key={user.id} className="flex items-center gap-3 p-3">
                                <Avatar name={user.fullName} />
                                <div className="min-w-0 flex-1">
                                    <p className="text-foreground truncate text-sm font-medium">{user.fullName}</p>
                                    <p className="text-muted truncate text-xs">{user.email}</p>
                                </div>
                                {can(ACCESS_CODES.removeRoleUser) && (
                                    <ActionButton
                                        label={`Remove ${user.fullName} from ${role.name}`}
                                        icon={UserMinus}
                                        tone="danger"
                                        onClick={() => setRemoving(user)}
                                        disabledReason={!hasFullAccess && user.id === userId ? "You cannot change your own roles or permissions." : undefined}
                                    />
                                )}
                            </li>
                        ))}
                    </ul>
                </>
            )}

            {adding && <AddRoleUsersModal role={role} onClose={() => setAdding(false)} />}
            {removing && (
                <ConfirmDialog
                    open
                    title={`Remove ${removing.fullName} from ${role.name}?`}
                    message={`${removing.fullName} loses the permissions that only this role gives them.`}
                    confirmLabel="Remove from role"
                    loading={isRemoving}
                    onConfirm={() => remove(removing)}
                    onClose={() => setRemoving(null)}
                />
            )}
        </div>
    );
}

function AddRoleUsersModal({ role, onClose }: { role: IAccessRoleDetail; onClose: () => void }) {
    const { hasFullAccess, userId } = useAccess();
    const [search, setSearch] = useState("");
    const [chosen, setChosen] = useState<string[]>([]);
    const deferredSearch = useDeferredValue(search.trim());
    // Only the role's own school. A super admin's list would otherwise hold everyone, so the platform is named too.
    const scope = useSchoolScope();
    const tenantId = scope.isSuperAdmin ? (scope.tenantId ?? scope.platformTenantId) : undefined;
    const { data, error, isLoading } = useGetAccessUsersQuery({ page: 1, pageSize: 50, search: deferredSearch || undefined, tenantId });
    const [addUsers, { isLoading: isAdding }] = useAddRoleUsersMutation();

    const candidates = data?.items.filter((user) => !role.users.some((member) => member.id === user.id) && (hasFullAccess || user.id !== userId)) ?? [];

    const submit = async () => {
        try {
            await addUsers({ id: role.id, userIds: chosen }).unwrap();
            toast.success(`${chosen.length} ${chosen.length === 1 ? "user" : "users"} added to ${role.name}.`);
            onClose();
        } catch (error) {
            getApiErrorMessage(error);
        }
    };

    return (
        <Modal open onClose={onClose} title={`Add users to ${role.name}`}>
            <ModalBody>
                <label className="block">
                    <span className="sr-only">Search users</span>
                    <input
                        type="search"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search by name or email"
                        className="border-input bg-background text-foreground focus:border-primary h-11 w-full rounded-md border px-3 text-sm outline-none"
                    />
                </label>
                {error ? (
                    <ErrorState error={error} />
                ) : isLoading ? (
                    <Skeleton />
                ) : candidates.length === 0 ? (
                    <p className="text-muted text-center text-sm">No one else to add.</p>
                ) : (
                    <ul className="border-border divide-border divide-y rounded-lg border">
                        {candidates.map((user) => (
                            <li key={user.id}>
                                <label className="flex cursor-pointer items-center gap-3 p-3">
                                    <input
                                        type="checkbox"
                                        checked={chosen.includes(user.id)}
                                        onChange={(event) => setChosen(event.target.checked ? [...chosen, user.id] : chosen.filter((id) => id !== user.id))}
                                        className="accent-primary size-4 shrink-0"
                                    />
                                    <span className="min-w-0">
                                        <span className="text-foreground block truncate text-sm font-medium">{user.fullName}</span>
                                        <span className="text-muted block truncate text-xs">{user.email}</span>
                                    </span>
                                </label>
                            </li>
                        ))}
                    </ul>
                )}
                {data && data.pagination.totalCount > data.items.length && <p className="text-muted text-xs">Showing the first {data.items.length}. Search to find others.</p>}
            </ModalBody>
            <ModalFooter>
                <Button type="cancel" onClick={onClose}>
                    Cancel
                </Button>
                <Button loading={isAdding} disabled={chosen.length === 0} onClick={submit}>
                    Add {chosen.length || ""} {chosen.length === 1 ? "user" : "users"}
                </Button>
            </ModalFooter>
        </Modal>
    );
}
