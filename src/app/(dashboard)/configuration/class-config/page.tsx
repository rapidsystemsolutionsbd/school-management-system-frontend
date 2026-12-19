
"use client";

import { useState } from "react";
import { toast } from "react-toastify";
import { Layers3 } from "lucide-react";

import { Button } from "@/components/common/buttons";
import {
    DataTable,
    type TableColumn,
} from "@/components/common/tables";

import { getApiErrorMessage } from "@/lib/ApiErrorHandle";

import {
    useGetAllClassConfigurationsQuery,
    useCreateClassConfigurationMutation,
    useUpdateClassConfigurationMutation,
    useDeleteClassConfigurationMutation,
} from "@/lib/api/classConfigurationApi";

import AddClassConfiguration from "./AddClassConfiguration";

import type {
    IClassConfiguration,
    IClassConfigurationForm,
} from "./class-configuration.types";
import { defaultPagination } from "../year-setup/year-setup.constants";

export default function ClassConfigurationPage() {
    // Get All Class Configurations
    const [page, setPage] = useState(defaultPagination.page);
    const [pageSize, setPageSize] = useState(defaultPagination.pageSize);

    const { data: configurationsData } = useGetAllClassConfigurationsQuery({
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

    // Mutations
    const [createConfiguration, { isLoading: isCreating }] =
        useCreateClassConfigurationMutation();

    const [updateConfiguration, { isLoading: isUpdating }] =
        useUpdateClassConfigurationMutation();

    const [deleteConfiguration] =
        useDeleteClassConfigurationMutation();

    // States
    const [openModal, setOpenModal] = useState(false);

    const [selectedConfiguration, setSelectedConfiguration] =
        useState<IClassConfiguration | null>(null);

    // Open Create Modal
    const handleCreate = () => {
        setSelectedConfiguration(null);
        setOpenModal(true);
    };

    // Open Edit Modal
    const handleEdit = (item: IClassConfiguration) => {
        setSelectedConfiguration(item);
        setOpenModal(true);
    };

    // View Configuration
    const handleView = (item: IClassConfiguration) => {
        console.log("View Class Configuration:", item);
    };

    // Delete Configuration
    const handleDelete = async (item: IClassConfiguration) => {

        const confirmed = window.confirm(
            `Are you sure you want to delete this configuration?`
        );

        if (!confirmed) return;

        try {
            await deleteConfiguration(item.id).unwrap();

            toast.success("Class configuration deleted successfully.");
        } catch (error) {
            getApiErrorMessage(error);
        }
    };

    // Create / Update Configuration
    const handleSave = async (
        values: IClassConfigurationForm,
        id?: string
    ) => {
        const payload: IClassConfigurationForm = {
            classId: values.classId,
            versionId: values.versionId,
            shiftId: values.shiftId,
            sectionId: values.sectionId,
            roomNumber: values.roomNumber.trim(),
            isActive: values.isActive,
        };

        try {
            if (id) {
                await updateConfiguration({
                    id,
                    body: payload,
                }).unwrap();

                toast.success(
                    "Class configuration updated successfully."
                );
            } else {
                await createConfiguration(payload).unwrap();

                toast.success(
                    "Class configuration created successfully."
                );
            }

            setOpenModal(false);
            setSelectedConfiguration(null);
        } catch (error) {
            getApiErrorMessage(error);
        }
    };

    // Table Columns
    const columns: TableColumn<IClassConfiguration>[] = [
        {
            key: "className",
            header: "Class Name",
            render: (value) => (
                <span className="text-foreground font-semibold">
                    {String(value)}
                </span>
            ),
        },
        {
            key: "versionName",
            header: "Version",
            render: (value) => (
                <span className="text-foreground">
                    {String(value)}
                </span>
            ),
        },
        {
            key: "shiftName",
            header: "Shift",
            render: (value) => (
                <span className="text-foreground">
                    {String(value)}
                </span>
            ),
        },
        {
            key: "sectionName",
            header: "Section",
            render: (value) => (
                <div className="flex items-center gap-2">
                    <div className="bg-primary/10 text-primary flex size-9 shrink-0 items-center justify-center rounded-lg">
                        <Layers3 className="size-4" />
                    </div>

                    <span className="text-foreground font-medium">
                        {String(value)}
                    </span>
                </div>
            ),
        },
        {
            key: "roomNumber",
            header: "Room Number",
            render: (value) => (
                <span className="text-muted">
                    {String(value || "Not assigned")}
                </span>
            ),
        },

        {
            key: "isActive",
            header: "Status",
            render: (value) => (
                <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${value
                        ? "bg-success/10 text-success"
                        : "bg-danger/10 text-danger"
                        }`}
                >
                    <span
                        className={`size-1.5 rounded-full ${value ? "bg-success" : "bg-danger"
                            }`}
                    />
                    {value ? "Active" : "Inactive"}
                </span>
            ),
        },
    ];

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-foreground text-2xl font-bold tracking-tight">
                        Class Configuration
                    </h1>

                    <p className="text-muted mt-1 text-sm">
                        Configure classes using existing class,
                        version, shift and section setups.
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
            <DataTable<IClassConfiguration>
                data={configurationsData?.items ?? []}
                columns={columns}
                rowKey="id"
                emptyMessage="No class configurations found."
                pagination={pagination}
                actions={{
                    view: handleView,
                    edit: handleEdit,
                    delete: handleDelete,
                }}
            />

            {/* Create / Edit Modal */}
            <AddClassConfiguration
                open={openModal}
                onClose={() => {
                    setOpenModal(false);
                    setSelectedConfiguration(null);
                }}
                onSubmit={handleSave}
                classItem={selectedConfiguration}
                isLoading={isCreating || isUpdating}
            />
        </div>
    );
}
