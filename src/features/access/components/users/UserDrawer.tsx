"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "react-toastify";

import { Button } from "@/components/common/buttons";
import { ConfirmDialog } from "@/components/common/overlay/ConfirmDialog";
import { Modal, ModalBody, ModalFooter } from "@/components/common/overlay/Modal";
import { PasswordField } from "@/components/common/ui/PasswordField";
import { Form, FormCheckbox, FormField } from "@/components/form";
import GroupCheckboxDropdown from "@/components/form/GroupCheckboxDropdown";
import { useCreateAccessUserMutation, useGetAccessRolesQuery, useSetUserRolesMutation, useUpdateAccessUserMutation } from "@/lib/api/accessApi";
import { ACCESS_CODES } from "../../access.codes";
import { useSchoolScope } from "../../useSchoolScope";
import { useSchools } from "../SchoolSelect";
import { userSchema } from "../../access.schema";
import type { IAccessUser } from "../../access.types";
import { showFormError } from "../../formErrors";
import { RoleChips } from "./UserBadges";
import { useUserRules } from "./userRules";

interface IUserFormValues {
    email: string;
    fullName: string;
    password: string;
    roleIds: string[];
    isActive: boolean;
    isSchoolAdmin: boolean;
}

const FIELDS = ["email", "fullName", "password", "roleIds"] as const;

const sameIds = (a: string[], b: string[]) => a.length === b.length && a.every((id) => b.includes(id));

/** Add a user, or edit one when `user` is given. Mount it only while open. */
export function UserDrawer({ user, onClose }: { user?: IAccessUser; onClose: () => void }) {
    const isEdit = !!user;
    const { access, lastAdmin, ownAccess } = useUserRules();
    const canReadRoles = access.can(ACCESS_CODES.viewRoles);
    // Roles always come from the user's own school; a new user joins the chosen one.
    const scope = useSchoolScope();
    const school = user ? scope.scopeOf(user.tenantId) : scope.tenantId;
    const { schools } = useSchools();
    const { currentData: roles = [] } = useGetAccessRolesQuery({ tenantId: school }, { skip: !canReadRoles });

    const [createUser, { isLoading: isCreating }] = useCreateAccessUserMutation();
    const [updateUser, { isLoading: isUpdating }] = useUpdateAccessUserMutation();
    const [setUserRoles, { isLoading: isSettingRoles }] = useSetUserRolesMutation();
    const [grantAdmin, setGrantAdmin] = useState<IUserFormValues | null>(null);

    const form = useForm<IUserFormValues>({
        resolver: zodResolver(userSchema(isEdit)),
        defaultValues: {
            email: user?.email ?? "",
            fullName: user?.fullName ?? "",
            password: "",
            roleIds: user?.roles.map((role) => role.id) ?? [],
            isActive: user?.isActive ?? true,
            isSchoolAdmin: user?.isSchoolAdmin ?? false,
        },
        mode: "onBlur",
    });
    const roleIds = useWatch({ control: form.control, name: "roleIds" });

    const canEditDetails = !user || access.can(ACCESS_CODES.updateUser);
    const rolesLocked = !canReadRoles
        ? "You don't have access to the list of roles."
        : user
            ? (ownAccess(user) ?? (access.can(ACCESS_CODES.setUserRoles) ? undefined : "You don't have access to change roles."))
            : undefined;
    const adminLocked = user ? (user.id === access.userId ? "You cannot block yourself or change your own admin right." : lastAdmin(user)) : undefined;

    const save = async (values: IUserFormValues) => {
        try {
            if (!user) {
                await createUser({ email: values.email.trim(), fullName: values.fullName.trim(), password: values.password, roleIds: values.roleIds, tenantId: school }).unwrap();
                toast.success(`${values.fullName.trim()} was added.`);
            } else {
                if (canEditDetails) {
                    const res = await updateUser({
                        id: user.id,
                        fullName: values.fullName.trim(),
                        isActive: values.isActive,
                        ...(access.hasFullAccess && { isSchoolAdmin: values.isSchoolAdmin }),
                    }).unwrap();

                    console.log({ res })
                }
                if (
                    !rolesLocked &&
                    !sameIds(
                        values.roleIds,
                        user.roles.map((role) => role.id),
                    )
                ) {
                    const payload = {
                        id: user.id, roleIds: values.roleIds
                    }
                    console.log(payload)
                    const response = await setUserRoles(payload).unwrap();
                    console.log({ response })
                }
                toast.success(`${values.fullName.trim()} was saved.`);
            }
            onClose();
        } catch (error) {
            console.log("Error saving user:", error);
            setGrantAdmin(null);
            showFormError(error, form.setError, FIELDS);
        }
    };

    const onSubmit = (values: IUserFormValues) => (values.isSchoolAdmin && !user?.isSchoolAdmin && access.hasFullAccess && isEdit ? setGrantAdmin(values) : save(values));

    const busy = isCreating || isUpdating || isSettingRoles;
    const schoolName = schools.find((item) => item.id === school)?.name;
    const newUserNote = scope.isSuperAdmin ? `They will belong to ${school ? (schoolName ?? "the chosen school") : "the platform"}.` : "";

    return (
        <Modal open onClose={onClose} variant="drawer" title={isEdit ? `Edit ${user.fullName}` : "Add user"} description={isEdit ? user.email : `They sign in with this email and password. ${newUserNote}`.trim()}>
            <Form form={form} onSubmit={onSubmit} noValidate className="flex min-h-0 flex-1 flex-col">
                <ModalBody>
                    <FormField<IUserFormValues> name="fullName" label="Full name" required autoComplete="off" disabled={!canEditDetails} />

                    {!isEdit && (
                        <>
                            <FormField<IUserFormValues> name="email" label="Email" type="email" required autoComplete="off" />
                            <PasswordField<IUserFormValues> name="password" label="Password" showStrength />
                        </>
                    )}

                    {rolesLocked ? (
                        <div>
                            <p className="text-foreground mb-2 text-sm font-semibold">Roles</p>
                            {user && <RoleChips roles={user.roles} />}
                            <p className="text-muted mt-2 text-sm">{rolesLocked}</p>
                        </div>
                    ) : (
                        <div>
                            <GroupCheckboxDropdown<IUserFormValues> name="roleIds" title="Roles" placeholder="Choose roles" activeOptions={roles} />
                            <div className="mt-2">
                                <RoleChips roles={roles.filter((role) => roleIds.includes(role.id))} />
                            </div>
                        </div>
                    )}

                    {isEdit && canEditDetails && (
                        <div className="border-border bg-muted-background/30 space-y-3 rounded-xl border p-4">
                            <FormCheckbox<IUserFormValues> name="isActive" label="Active (can sign in)" disabled={!!adminLocked} />
                            {access.hasFullAccess && <FormCheckbox<IUserFormValues> name="isSchoolAdmin" label="School Admin (can do everything in this school)" disabled={!!adminLocked} />}
                            {adminLocked && <p className="text-muted text-sm">{adminLocked}</p>}
                        </div>
                    )}
                </ModalBody>
                <ModalFooter>
                    <Button type="cancel" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button type="submit" loading={busy}>
                        {isEdit ? "Save changes" : "Add user"}
                    </Button>
                </ModalFooter>
            </Form>

            {grantAdmin && (
                <ConfirmDialog
                    open
                    title={`Make ${grantAdmin.fullName} a School Admin?`}
                    message={`${grantAdmin.fullName} will be able to see and change everything in this school, including other users.`}
                    confirmLabel="Make School Admin"
                    loading={busy}
                    onConfirm={() => save(grantAdmin)}
                    onClose={() => setGrantAdmin(null)}
                />
            )}
        </Modal>
    );
}
