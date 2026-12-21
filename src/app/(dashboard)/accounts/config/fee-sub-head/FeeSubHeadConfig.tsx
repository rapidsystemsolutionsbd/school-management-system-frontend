
"use client";

import { useState } from "react";
import { toast } from "react-toastify";
import { ReceiptText } from "lucide-react";

import { Button } from "@/components/common/buttons";
import {
    DataTable,
    type TableColumn,
} from "@/components/common/tables";

import { getApiErrorMessage } from "@/lib/ApiErrorHandle";

import {
    useGetAllFeeSubHeadConfigurationsQuery,
    useCreateFeeSubHeadConfigurationMutation,
    useUpdateFeeSubHeadConfigurationMutation,
    useDeleteFeeSubHeadConfigurationMutation,
} from "@/lib/api/feeSubHeadConfigurationApi";

import { defaultPagination } from "@/app/(dashboard)/configuration/year-setup/year-setup.constants";

import AddFeeSubHeadConfig from "./AddFeeSubHeadConfig";

import type { IFeeSubHeadConfigForm } from "./fee-sub-head.schema";
import type { IFeeSubHeadConfig } from "./fee-sub-head.types";
import { IFeeSubHeadSetup } from "../../setup/fee-sub-head-setup/fee-sub-head-setup.types";

export default function FeeSubHeadConfig() {
    // Pagination & Query
    const [page, setPage] = useState(defaultPagination.page);
    const [pageSize, setPageSize] = useState(defaultPagination.pageSize);

    const { data: feeSubHeadConfigsData } =
        useGetAllFeeSubHeadConfigurationsQuery({
            page,
            pageSize,
        });
    console.log({ feeSubHeadConfigsData })
    const pagination = {
        ...(feeSubHeadConfigsData?.pagination || defaultPagination),
        page,
        pageSize,
        onPageChange: setPage,
        onPageSizeChange: (size: number) => {
            setPageSize(size);
            setPage(1);
        },
    };

    // Mutations
    const [createFeeSubHeadConfig, { isLoading: isCreating }] =
        useCreateFeeSubHeadConfigurationMutation();

    const [updateFeeSubHeadConfig, { isLoading: isUpdating }] =
        useUpdateFeeSubHeadConfigurationMutation();

    const [deleteFeeSubHeadConfig] =
        useDeleteFeeSubHeadConfigurationMutation();

    // States
    const [openModal, setOpenModal] = useState(false);

    const [selectedFeeSubHeadConfig, setSelectedFeeSubHeadConfig] =
        useState<IFeeSubHeadConfig | null>(null);

    // Create Fee Sub Head Configuration
    const handleCreate = () => {
        setSelectedFeeSubHeadConfig(null);
        setOpenModal(true);
    };

    // Edit Fee Sub Head Configuration
    const handleEdit = (item: IFeeSubHeadConfig) => {
        setSelectedFeeSubHeadConfig(item);
        setOpenModal(true);
    };

    // View Fee Sub Head Configuration
    const handleView = (item: IFeeSubHeadConfig) => {
        console.log("View fee sub head config:", item);
    };

    // Delete Fee Sub Head Configuration
    const handleDelete = async (item: IFeeSubHeadConfig) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${item.feeSubHead}" from "${item.feeHead}"?`
        );

        if (!confirmed) return;

        try {
            await deleteFeeSubHeadConfig(item.id).unwrap();

            toast.success(
                "Fee sub head configuration deleted successfully."
            );
        } catch (error) {
            getApiErrorMessage(error);
        }
    };

    // Create / Update Fee Sub Head Configuration
    const handleSaveFeeSubHeadConfig = async (
        values: IFeeSubHeadConfigForm,
        id?: string
    ) => {
        const payload = {
            feeHead: values.feeHead.trim(),
            feeSubHead: values.feeSubHead,
        };

        try {
            if (id) {
                await updateFeeSubHeadConfig({
                    id,
                    body: payload,
                }).unwrap();

                toast.success(
                    "Fee sub head configuration updated successfully."
                );
            } else {
                await createFeeSubHeadConfig(payload).unwrap();

                toast.success(
                    "Fee sub head configuration created successfully."
                );
            }

            setOpenModal(false);
            setSelectedFeeSubHeadConfig(null);
        } catch (error) {
            getApiErrorMessage(error);
        }
    };

    // Table Columns
    const columns: TableColumn<IFeeSubHeadConfig>[] = [
        {
            key: "feeHeadName",
            header: "Fee Head Name",
            className: "min-w-[200px]",
            render: (value) => (
                <div className="flex items-center gap-3">
                    <div className="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
                        <ReceiptText className="size-5" />
                    </div>

                    <span className="text-foreground font-semibold">
                        {String(value)}
                    </span>
                </div>
            ),
        },
        {
            key: "feeSubHeads",
            header: "Fee Sub Head Name",
            className: "min-w-[220px]",
            render: (value) => {
                const subHeads = value as IFeeSubHeadSetup[];

                return (
                    <div className="flex flex-wrap gap-2">
                        {subHeads?.map((item) => (
                            <span
                                key={item.id}
                                className="rounded-md bg-primary/10 px-3 py-1 text-sm font-medium text-primary"
                            >
                                {item.feeSubHeadName}
                            </span>
                        ))}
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
                        Fee Sub Head Configuration
                    </h1>

                    <p className="text-muted mt-1 text-sm">
                        Manage fee sub heads under each fee head.
                    </p>
                </div>

                <Button
                    type="submit"
                    onClick={handleCreate}
                >
                    Add Fee Sub Head Config
                </Button>
            </div>

            {/* Configuration Table */}
            <DataTable<IFeeSubHeadConfig>
                data={feeSubHeadConfigsData?.items ?? []}
                columns={columns}
                rowKey="id"
                emptyMessage="No fee sub head configurations found."
                pagination={pagination}
                actions={{
                    view: handleView,
                    edit: handleEdit,
                    delete: handleDelete,
                }}
            />

            {/* Add / Edit Modal */}
            <AddFeeSubHeadConfig
                open={openModal}
                onClose={() => {
                    setOpenModal(false);
                    setSelectedFeeSubHeadConfig(null);
                }}
                onSubmit={handleSaveFeeSubHeadConfig}
                feeSubHeadItem={selectedFeeSubHeadConfig}
                isLoading={isCreating || isUpdating}
            />
        </div>
    );
}
