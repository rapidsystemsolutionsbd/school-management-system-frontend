"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

import { Button } from "@/components/common/buttons";
import { Modal, ModalBody, ModalFooter } from "@/components/common/overlay/Modal";
import { PasswordField } from "@/components/common/ui/PasswordField";
import { Form } from "@/components/form";
import { useResetUserPasswordMutation } from "@/lib/api/accessApi";
import { resetPasswordSchema } from "../../access.schema";
import type { IAccessUser } from "../../access.types";
import { showFormError } from "../../formErrors";

export function ResetPasswordModal({ user, onClose }: { user: IAccessUser; onClose: () => void }) {
    const [resetPassword, { isLoading }] = useResetUserPasswordMutation();
    const form = useForm<{ newPassword: string }>({ resolver: zodResolver(resetPasswordSchema), defaultValues: { newPassword: "" } });

    const onSubmit = async ({ newPassword }: { newPassword: string }) => {
        try {
            await resetPassword({ id: user.id, newPassword }).unwrap();
            toast.success(`Password reset for ${user.fullName}.`);
            onClose();
        } catch (error) {
            showFormError(error, form.setError, ["newPassword"]);
        }
    };

    return (
        <Modal open onClose={onClose} title={`Reset password for ${user.fullName}`} description="Their old password stops working. Give them the new one yourself.">
            <Form form={form} onSubmit={onSubmit} noValidate className="flex min-h-0 flex-col">
                <ModalBody>
                    <PasswordField<{ newPassword: string }> name="newPassword" label="New password" showStrength />
                </ModalBody>
                <ModalFooter>
                    <Button type="cancel" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button type="submit" loading={isLoading}>
                        Reset password
                    </Button>
                </ModalFooter>
            </Form>
        </Modal>
    );
}
