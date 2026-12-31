"use client";

import { Ban, CheckCircle2, Eye, KeyRound, Pencil, Trash2 } from "lucide-react";

import { ActionButton } from "@/components/common/ui/ActionButton";
import { ACCESS_CODES } from "../../access.codes";
import type { IAccessUser } from "../../access.types";
import type { useUserActions } from "./useUserActions";
import type { useUserRules } from "./userRules";

interface UserActionButtonsProps {
    user: IAccessUser;
    rules: ReturnType<typeof useUserRules>;
    actions: ReturnType<typeof useUserActions>;
    onView?: () => void;
    onEdit: () => void;
}

export function UserActionButtons({ user, rules, actions, onView, onEdit }: UserActionButtonsProps) {
    const { can } = rules.access;

    return (
        <>
            {onView && can(ACCESS_CODES.viewUser) && <ActionButton label={`View ${user.fullName}`} icon={Eye} tone="info" onClick={onView} />}
            {(can(ACCESS_CODES.updateUser) || can(ACCESS_CODES.setUserRoles)) && <ActionButton label={`Edit ${user.fullName}`} icon={Pencil} onClick={onEdit} disabledReason={rules.manage(user)} />}
            {can(ACCESS_CODES.updateUser) && (
                <ActionButton
                    label={`${user.isActive ? "Block" : "Unblock"} ${user.fullName}`}
                    icon={user.isActive ? Ban : CheckCircle2}
                    tone="warning"
                    onClick={() => actions.toggleBlock(user)}
                    disabledReason={rules.block(user)}
                />
            )}
            {can(ACCESS_CODES.resetPassword) && <ActionButton label={`Reset password of ${user.fullName}`} icon={KeyRound} onClick={() => actions.resetPassword(user)} disabledReason={rules.manage(user)} />}
            {can(ACCESS_CODES.deleteUser) && <ActionButton label={`Delete ${user.fullName}`} icon={Trash2} tone="danger" onClick={() => actions.remove(user)} disabledReason={rules.remove(user)} />}
        </>
    );
}
