
"use client";

import { useState } from "react";
import { Layers3 } from "lucide-react";
import { toast } from "react-toastify";

import { Button } from "@/components/common/buttons";
import {
    DataTable,
    type TableColumn,
} from "@/components/common/tables";

import AddVersion from "./AddVersion";

import type {
    IVersionSetup,
    IVersionSetupForm,
} from "./version-setup.types";

import {
    useCreateVersionMutation,
    useDeleteVersionMutation,
    useGetAllVersionsQuery,
    useUpdateVersionMutation,
} from "@/lib/api/versionApi";

import { getApiErrorMessage } from "@/lib/ApiErrorHandle";
import { defaultPagination } from "../year-setup/year-setup.constants";

export default function VersionConfigurationPage() {
    const [page, setPage] = useState(defaultPagination.page);
    const [pageSize, setPageSize] = useState(defaultPagination.pageSize);

    const { data: versionsData } = useGetAllVersionsQuery({
        page,
        pageSize,
    });

    const pagination = {
        ...(versionsData?.pagination || defaultPagination),
        page,
        pageSize,

        onPageChange: setPage,
        onPageSizeChange: (size: number) => {
            setPageSize(size);
            setPage(1);
        },
    };

    const [openModal, setOpenModal] = useState(false);

    const [selectedVersion, setSelectedVersion] =
        useState<IVersionSetup | null>(null);

    const [createVersion, { isLoading: isCreating }] =
        useCreateVersionMutation();

    const [updateVersion, { isLoading: isUpdating }] =
        useUpdateVersionMutation();

    const [deleteVersion, { isLoading: isDeleting }] =
        useDeleteVersionMutation();

    // Create
    const handleCreate = () => {
        setSelectedVersion(null);
        setOpenModal(true);
    };

    // Edit
    const handleEdit = (item: IVersionSetup) => {
        setSelectedVersion(item);
        setOpenModal(true);
    };

    // View
    const handleView = (item: IVersionSetup) => {
        console.log("View version:", item);
    };

    // Delete
    const handleDelete = async (item: IVersionSetup) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${item.versionName}"?`
        );

        if (!confirmed) return;

        try {
            await deleteVersion(item.id).unwrap();

            toast.success("Version deleted successfully.");
        } catch (error) {
            getApiErrorMessage(error);
        }
    };

    // Create / Update
    const handleSaveVersion = async (
        values: IVersionSetupForm,
        id?: string
    ) => {
        const payload: IVersionSetupForm = {
            versionName: values.versionName.trim(),
            sl: String(values.sl),
            isActive: values.isActive,
        };

        try {
            if (id) {
                await updateVersion({
                    id,
                    body: payload,
                }).unwrap();

            } else {
                await createVersion(payload).unwrap();
            }

            setOpenModal(false);
            setSelectedVersion(null);

        } catch (error) {
            getApiErrorMessage(error);
        }
    };

    const columns: TableColumn<IVersionSetup>[] = [
        {
            key: "sl",
            header: "SL",
            render: (value) => (
                <span className="text-foreground font-medium">
                    {String(value)}
                </span>
            ),
        },
        {
            key: "versionName",
            header: "Version Name",
            className: "min-w-[220px]",
            render: (value) => (
                <div className="flex items-center gap-3">
                    <div className="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
                        <Layers3 className="size-5" />
                    </div>

                    <span className="text-foreground font-semibold">
                        {String(value)}
                    </span>
                </div>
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
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-foreground text-2xl font-bold tracking-tight">
                        Version Configuration
                    </h1>

                    <p className="text-muted mt-1 text-sm">
                        Manage school versions and their status.
                    </p>
                </div>

                <Button
                    type="submit"
                    onClick={handleCreate}
                >
                    Add Version
                </Button>
            </div>

            <DataTable<IVersionSetup>
                data={versionsData?.items || []}
                columns={columns}
                rowKey="id"
                emptyMessage="No versions found."
                pagination={pagination}
                actions={{
                    view: handleView,
                    edit: handleEdit,
                    delete: handleDelete,
                }}
            />

            <AddVersion
                open={openModal}
                onClose={() => {
                    setOpenModal(false);
                    setSelectedVersion(null);
                }}
                onSubmit={handleSaveVersion}
                versionItem={selectedVersion}
                isLoading={isCreating || isUpdating}
            />
        </div>
    );
}
