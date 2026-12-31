"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

import { Button } from "@/components/common/buttons";
import { Modal, ModalBody, ModalFooter } from "@/components/common/overlay/Modal";
import { PasswordField } from "@/components/common/ui/PasswordField";
import { Form } from "@/components/form";
import { useChangeMyPasswordMutation } from "@/lib/api/accessApi";
import { myPasswordSchema } from "../../access.schema";
import { showFormError } from "../../formErrors";

interface IMyPassword {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
}

export function MyPasswordModal({ onClose }: { onClose: () => void }) {
    const [changePassword, { isLoading }] = useChangeMyPasswordMutation();
    const form = useForm<IMyPassword>({ resolver: zodResolver(myPasswordSchema), defaultValues: { currentPassword: "", newPassword: "", confirmPassword: "" } });

    const onSubmit = async ({ currentPassword, newPassword }: IMyPassword) => {
        try {
            await changePassword({ currentPassword, newPassword }).unwrap();
            toast.success("Your password was changed.");
            onClose();
        } catch (error) {
            showFormError(error, form.setError, ["currentPassword", "newPassword"]);
        }
    };

    return (
        <Modal open onClose={onClose} title="My password" description="Change the password you sign in with.">
            <Form form={form} onSubmit={onSubmit} noValidate className="flex min-h-0 flex-col">
                <ModalBody>
                    <PasswordField<IMyPassword> name="currentPassword" label="Current password" autoComplete="current-password" />
                    <PasswordField<IMyPassword> name="newPassword" label="New password" showStrength />
                    <PasswordField<IMyPassword> name="confirmPassword" label="Repeat new password" />
                </ModalBody>
                <ModalFooter>
                    <Button type="cancel" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button type="submit" loading={isLoading}>
                        Change password
                    </Button>
                </ModalFooter>
            </Form>
        </Modal>
    );
}
