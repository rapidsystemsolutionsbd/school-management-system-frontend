"use client";

import * as React from "react";
import { Layers3, X } from "lucide-react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/common/buttons";
import {
    FormSelect,
} from "@/components/form";

import { groupConfigurationSchema } from "./group-configuration.schema";

import type {
    IGroupConfiguration,
    IGroupConfigurationForm,
} from "./group-configuration.types";
import { getGroupConfigurationDefaultValues, } from "./group-configuration.constants";

import GroupCheckboxDropdown from "@/components/form/GroupCheckboxDropdown";
import { useSetupOptions } from "@/hooks/useSetupOptions";

interface AddGroupConfigurationProps {
    open: boolean;
    onClose: () => void;
    onSubmit: (
        data: IGroupConfigurationForm,
        id?: string
    ) => void;
    groupItem?: IGroupConfiguration | null;
    isLoading: boolean;
}

export default function AddGroupConfiguration({
    open,
    onClose,
    onSubmit,
    groupItem = null,
    isLoading = false
}: AddGroupConfigurationProps) {
    const form = useForm<IGroupConfigurationForm>({
        resolver: zodResolver(groupConfigurationSchema),
        defaultValues: getGroupConfigurationDefaultValues(),
        mode: "onBlur",
    });

    const {
        classes,
        versions,
        groups,
    } = useSetupOptions();

    const { handleSubmit, reset } = form;
    const isEdit = Boolean(groupItem);

    React.useEffect(() => {
        if (!open) return;

        reset({
            ...getGroupConfigurationDefaultValues(),
            ...(groupItem
                ? {
                    classId: groupItem.classId,
                    versionId: groupItem.versionId,
                    groupIds: [...groupItem.groupIds],
                }
                : {}),
        });
    }, [open, groupItem, reset]);

    React.useEffect(() => {
        if (!open) return;

        reset(getGroupConfigurationDefaultValues(groupItem));
    }, [open, groupItem, reset]);

    const handleCancel = () => {
        reset(getGroupConfigurationDefaultValues());
        onClose();
    };

    const handleFormSubmit = (
        values: IGroupConfigurationForm
    ) => {
        console.log({ values })
        onSubmit(values, groupItem?.id);
        groupItem?.id
    };

    if (!open) return null;

    return (
        <FormProvider {...form}>
            <div
                className="modal-overlay modal-overlay-open"
                onMouseDown={handleCancel}
            >
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="group-config-title"
                    className="modal-content modal-content-open border-border bg-card flex h-160 w-full max-w-2xl flex-col overflow-hidden rounded-2xl border shadow-2xl"
                    onMouseDown={(event) =>
                        event.stopPropagation()
                    }
                >
                    <div className="border-border flex items-center justify-between border-b px-5 py-4 sm:px-6">
                        <div className="flex items-center gap-3">
                            <div className="bg-primary/10 text-primary flex size-11 items-center justify-center rounded-xl">
                                <Layers3 className="size-5" />
                            </div>

                            <div>
                                <h2
                                    id="group-config-title"
                                    className="text-foreground text-xl font-bold tracking-tight"
                                >
                                    {isEdit
                                        ? "Edit Group Configuration"
                                        : "Create Group Configuration"}
                                </h2>

                                <p className="text-muted mt-0.5 text-sm">
                                    Assign groups to a class and version.
                                </p>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={handleCancel}
                            aria-label="Close"
                            className="text-muted hover:bg-muted-background hover:text-foreground inline-flex size-9 items-center justify-center rounded-lg transition-colors"
                        >
                            <X className="size-5" />
                        </button>
                    </div>

                    <form
                        onSubmit={handleSubmit(handleFormSubmit)}
                        className="flex min-h-0 flex-1 flex-col"
                    >
                        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">
                            <FormSelect<IGroupConfigurationForm>
                                name="classId"
                                label="Class Name"
                                placeholder="Select a class"
                                options={classes}
                                required
                            />

                            <FormSelect<IGroupConfigurationForm>
                                name="versionId"
                                label="Version Name"
                                placeholder="Select a version"
                                options={versions}
                                required
                            />

                            <GroupCheckboxDropdown title="groupId" name="groupIds" activeOptions={groups} />

                        </div>

                        <div className="border-border bg-muted-background/30 flex flex-col-reverse gap-3 border-t p-5 sm:flex-row sm:justify-end sm:p-6">
                            <Button
                                type="cancel"
                                size="md"
                                onClick={handleCancel}
                            >
                                Cancel
                            </Button>

                            <Button type="submit" size="md" disabled={isLoading}>
                                {isLoading
                                    ? isEdit
                                        ? "Updating..."
                                        : "Creating..."
                                    : isEdit
                                        ? "Update Configuration"
                                        : "Create Configuration"}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </FormProvider>
    );
}