
"use client";

import { useState } from "react";
import { toast } from "react-toastify";

import { Button } from "@/components/common/buttons";
import {
    DataTable,
    type TableColumn,
} from "@/components/common/tables";

import { getApiErrorMessage } from "@/lib/ApiErrorHandle";

import {
    useGetAllGroupConfigurationsQuery,
    useCreateGroupConfigurationMutation,
    useUpdateGroupConfigurationMutation,
    useDeleteGroupConfigurationMutation,
} from "@/lib/api/groupConfigApi";

import { useSetupOptions } from "@/hooks/useSetupOptions";

import AddGroupConfiguration from "./AddGroupConfiguration";

import type {
    IGroupConfiguration,
    IGroupConfigurationForm,
} from "./group-configuration.types";

import type { ISetupOption } from "../class-config/class-configuration.types";
import { defaultPagination } from "../year-setup/year-setup.constants";

export default function GroupConfigurationPage() {
    // Get All Group Configurations
    const [page, setPage] = useState(defaultPagination.page);
    const [pageSize, setPageSize] = useState(defaultPagination.pageSize);

    const { data: configurationsData, isLoading,
        isFetching } = useGetAllGroupConfigurationsQuery({
            page,
            pageSize,
        });

    const pagination = {
        ...(configurationsData?.pagination || defaultPagination),

        // Always use current local state
        page,
        pageSize,

        onPageChange: setPage,
        onPageSizeChange: (size: number) => {
            setPageSize(size);
            setPage(1);
        },
    };


    // Setup Options
    const {
        classes,
        groups,
        versions,
    } = useSetupOptions();

    // Mutations
    const [createConfiguration, { isLoading: isCreating }] =
        useCreateGroupConfigurationMutation();

    const [updateConfiguration, { isLoading: isUpdating }] =
        useUpdateGroupConfigurationMutation();

    const [deleteConfiguration] =
        useDeleteGroupConfigurationMutation();

    // States
    const [openModal, setOpenModal] = useState(false);

    const [selectedConfiguration, setSelectedConfiguration] =
        useState<IGroupConfiguration | null>(null);

    // Get Option Name
    const getOptionName = (
        id: string,
        options: ISetupOption[]
    ) => options.find((item) => item.id === id)?.name ?? "—";

    // Get Group Names
    const getGroupNames = (ids: string[]) =>
        ids
            .map((id) =>
                groups.find((group) => group.id === id)?.name
            )
            .filter((name): name is string => Boolean(name));

    // Open Create Modal
    const handleCreate = () => {
        setSelectedConfiguration(null);
        setOpenModal(true);
    };

    // Open Edit Modal
    const handleEdit = (item: IGroupConfiguration) => {
        setSelectedConfiguration(item);
        setOpenModal(true);
    };

    // View Configuration
    const handleView = (item: IGroupConfiguration) => {
        console.log("View Group Configuration:", item);
    };

    // Delete Configuration
    const handleDelete = async (item: IGroupConfiguration) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete the group configuration for ${getOptionName(item.classId, classes)}?`
        );

        if (!confirmed) return;

        try {
            await deleteConfiguration({
                classId: item.classId,
                versionId: item.versionId,
            }).unwrap();

            toast.success(
                "Group configuration deleted successfully."
            );
        } catch (error) {
            getApiErrorMessage(error);
        }
    };

    // Create / Update Configuration
    const handleSave = async (
        values: IGroupConfigurationForm,
        id?: string
    ) => {
        console.log({ values })
        const payload: IGroupConfigurationForm = {
            classId: values.classId,
            versionId: values.versionId,
            groupIds: values.groupIds,
        };

        try {
            if (selectedConfiguration || id) {
                await updateConfiguration(payload).unwrap();

                toast.success(
                    "Group configuration updated successfully."
                );
            } else {
                await createConfiguration(payload).unwrap();

                toast.success(
                    "Group configuration created successfully."
                );
            }

            setOpenModal(false);
            setSelectedConfiguration(null);
        } catch (error) {
            getApiErrorMessage(error);
        }
    };

    // Table Columns
    const columns: TableColumn<IGroupConfiguration>[] = [
        {
            key: "classId",
            header: "Class Name",
            render: (value) => (
                <span className="text-foreground font-semibold">
                    {getOptionName(String(value), classes)}
                </span>
            ),
        },
        {
            key: "versionId",
            header: "Version Name",
            render: (value) => (
                <span className="text-foreground">
                    {getOptionName(String(value), versions)}
                </span>
            ),
        },
        {
            key: "groupIds",
            header: "Group Names",
            className: "min-w-[260px]",
            render: (value) => {
                const names = getGroupNames(value as string[]);

                return (
                    <div className="flex flex-wrap gap-2">
                        {names.length > 0 ? (
                            names.map((name) => (
                                <span
                                    key={name}
                                    className="bg-primary/10 text-primary rounded-full px-2.5 py-1 text-xs font-medium"
                                >
                                    {name}
                                </span>
                            ))
                        ) : (
                            <span className="text-muted">—</span>
                        )}
                    </div>
                );
            },
        },
    ];

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-foreground text-2xl font-bold tracking-tight">
                        Group Configuration
                    </h1>

                    <p className="text-muted mt-1 text-sm">
                        Configure academic groups for each class and version.
                    </p>
                </div>

                <Button
                    type="submit"
                    size="md"
                    onClick={handleCreate}
                >
                    Add Configuration
                </Button>
            </div>

            {/* DataTable */}
            <DataTable<IGroupConfiguration>
                data={configurationsData?.items ?? []}
                columns={columns}
                rowKey="classId"
                emptyMessage={
                    isLoading || isFetching
                        ? "Loading group configurations..."
                        : "No group configurations found."
                }
                pagination={pagination}
                actions={{
                    view: handleView,
                    edit: handleEdit,
                    delete: handleDelete,
                }}
            />

            {/* Create / Edit Modal */}
            <AddGroupConfiguration
                open={openModal}
                onClose={() => {
                    setOpenModal(false);
                    setSelectedConfiguration(null);
                }}
                onSubmit={handleSave}
                groupItem={selectedConfiguration}
                isLoading={isCreating || isUpdating}
            />
        </div>
    );
}
