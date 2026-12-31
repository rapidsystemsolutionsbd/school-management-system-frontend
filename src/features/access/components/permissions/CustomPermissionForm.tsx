"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

import { Button } from "@/components/common/buttons";
import { PageHeader } from "@/components/common/ui/PageHeader";
import { Form, FormField, FormTextarea } from "@/components/form";
import { useCreatePermissionMutation } from "@/lib/api/accessApi";
import { customPermissionSchema } from "../../access.schema";
import type { ICustomPermissionForm } from "../../access.types";
import { showFormError } from "../../formErrors";

const EMPTY = { module: "", feature: "", action: "", description: "" };

export function CustomPermissionForm() {
    const [createPermission, { isLoading }] = useCreatePermissionMutation();
    const form = useForm<ICustomPermissionForm>({ resolver: zodResolver(customPermissionSchema), defaultValues: EMPTY, mode: "onBlur" });

    const onSubmit = async (values: ICustomPermissionForm) => {
        try {
            const result = await createPermission(values).unwrap();
            toast.success(`Permission ${result.items.code} was created.`);
            form.reset(EMPTY);
        } catch (error) {
            showFormError(error, form.setError, ["module", "feature", "action", "description"]);
        }
    };

    return (
        <div className="space-y-6">
            <PageHeader title="Custom permissions" description="Add a permission for a menu or button that has no API of its own. It is shared by all schools." />

            <Form form={form} onSubmit={onSubmit} noValidate className="border-border bg-card max-w-2xl space-y-5 rounded-xl border p-4 sm:p-6">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                    <FormField<ICustomPermissionForm> name="module" label="Module" required autoComplete="off" />
                    <FormField<ICustomPermissionForm> name="feature" label="Feature" required autoComplete="off" />
                    <FormField<ICustomPermissionForm> name="action" label="Action" required autoComplete="off" />
                </div>
                <FormTextarea<ICustomPermissionForm> name="description" label="Description (shown as its name)" />
                <div className="flex justify-end">
                    <Button type="submit" loading={isLoading}>
                        Create permission
                    </Button>
                </div>
            </Form>
        </div>
    );
}
