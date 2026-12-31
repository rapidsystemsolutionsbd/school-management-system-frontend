"use client";

import { useState } from "react";
import { toast } from "react-toastify";

import { ConfirmDialog } from "@/components/common/overlay/ConfirmDialog";
import { getApiErrorMessage } from "@/lib/ApiErrorHandle";
import { useDeleteAccessUserMutation, useUpdateAccessUserMutation } from "@/lib/api/accessApi";
import type { IAccessUser } from "../../access.types";
import { ResetPasswordModal } from "./ResetPasswordModal";

type Pending = { kind: "block" | "delete" | "reset"; user: IAccessUser } | null;

/** Block, unblock, reset password and delete, with their confirmations. Render `dialogs` once. */
export function useUserActions(onDeleted?: () => void) {
    const [pending, setPending] = useState<Pending>(null);
    const [updateUser, { isLoading: isUpdating }] = useUpdateAccessUserMutation();
    const [deleteUser, { isLoading: isDeleting }] = useDeleteAccessUserMutation();

    const setActive = async (user: IAccessUser, isActive: boolean) => {
        try {
            await updateUser({ id: user.id, fullName: user.fullName, isActive }).unwrap();
            toast.success(`${user.fullName} is now ${isActive ? "active" : "blocked"}.`);
            setPending(null);
        } catch (error) {
            getApiErrorMessage(error);
        }
    };

    const remove = async (user: IAccessUser) => {
        try {
            await deleteUser(user.id).unwrap();
            toast.success(`${user.fullName} was deleted.`);
            setPending(null);
            onDeleted?.();
        } catch (error) {
            getApiErrorMessage(error);
        }
    };

    const close = () => setPending(null);

    const dialogs = (
        <>
            {pending?.kind === "block" && (
                <ConfirmDialog
                    open
                    title={`Block ${pending.user.fullName}?`}
                    message={`${pending.user.fullName} won't be able to sign in until you unblock them.`}
                    confirmLabel="Block user"
                    loading={isUpdating}
                    onConfirm={() => setActive(pending.user, false)}
                    onClose={close}
                />
            )}
            {pending?.kind === "delete" && (
                <ConfirmDialog
                    open
                    title={`Delete ${pending.user.fullName}?`}
                    message={`This removes ${pending.user.fullName} (${pending.user.email}) for good. It can't be undone.`}
                    confirmLabel="Delete user"
                    loading={isDeleting}
                    onConfirm={() => remove(pending.user)}
                    onClose={close}
                />
            )}
            {pending?.kind === "reset" && <ResetPasswordModal user={pending.user} onClose={close} />}
        </>
    );

    return {
        dialogs,
        toggleBlock: (user: IAccessUser) => (user.isActive ? setPending({ kind: "block", user }) : setActive(user, true)),
        resetPassword: (user: IAccessUser) => setPending({ kind: "reset", user }),
        remove: (user: IAccessUser) => setPending({ kind: "delete", user }),
    };
}
