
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
    useGetAllFeeSubHeadsQuery,
    useCreateFeeSubHeadMutation,
    useUpdateFeeSubHeadMutation,
    useDeleteFeeSubHeadMutation,
} from "@/lib/api/feeSubHeadApi";

import AddFeeSubHeadSetup from "./AddFeeSubHeadSetup";

import type { IFeeSubHeadSetup } from "./fee-sub-head-setup.types";

import { defaultPagination } from "@/app/(dashboard)/configuration/year-setup/year-setup.constants";
import { IFeeSubHeadSetupForm } from "./fee-sub-head-setup.schema";

export default function FeeSubHeadSetup() {
    // Pagination & Query
    const [page, setPage] = useState(defaultPagination.page);
    const [pageSize, setPageSize] = useState(defaultPagination.pageSize);

    const { data: feeSubHeadsData } = useGetAllFeeSubHeadsQuery({
        page,
        pageSize,
    });

    const pagination = {
        ...(feeSubHeadsData?.pagination || defaultPagination),
        page,
        pageSize,
        onPageChange: setPage,
        onPageSizeChange: (size: number) => {
            setPageSize(size);
            setPage(1);
        },
    };

    // Mutations
    const [createFeeSubHead, { isLoading: isCreating }] =
        useCreateFeeSubHeadMutation();

    const [updateFeeSubHead, { isLoading: isUpdating }] =
        useUpdateFeeSubHeadMutation();

    const [deleteFeeSubHead] = useDeleteFeeSubHeadMutation();

    // States
    const [openModal, setOpenModal] = useState(false);

    const [selectedFeeSubHead, setSelectedFeeSubHead] =
        useState<IFeeSubHeadSetup | null>(null);

    // Create Fee Sub Head
    const handleCreate = () => {
        setSelectedFeeSubHead(null);
        setOpenModal(true);
    };

    // Edit Fee Sub Head
    const handleEdit = (item: IFeeSubHeadSetup) => {
        setSelectedFeeSubHead(item);
        setOpenModal(true);
    };

    // View Fee Sub Head
    const handleView = (item: IFeeSubHeadSetup) => {
        console.log("View fee sub head:", item);
    };

    // Delete Fee Sub Head
    const handleDelete = async (item: IFeeSubHeadSetup) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete fee sub head "${item.feeSubHeadName}"?`
        );

        if (!confirmed) return;

        try {
            await deleteFeeSubHead(item.id).unwrap();

            toast.success("Fee sub head deleted successfully.");
        } catch (error) {
            getApiErrorMessage(error);
        }
    };

    // Create / Update Fee Sub Head
    const handleSaveFeeSubHead = async (
        values: IFeeSubHeadSetupForm,
        id?: string
    ) => {
        const payload = {
            feeSubHeadName: values.feeSubHeadName.trim(),
            sl: Number(values.sl),
            isActive: values.isActive,
        };

        try {
            if (id) {
                await updateFeeSubHead({
                    id,
                    body: payload,
                }).unwrap();

                toast.success("Fee sub head updated successfully.");
            } else {
                await createFeeSubHead(payload).unwrap();

                toast.success("Fee sub head created successfully.");
            }

            setOpenModal(false);
            setSelectedFeeSubHead(null);
        } catch (error) {
            getApiErrorMessage(error);
        }
    };

    // Table Columns
    const columns: TableColumn<IFeeSubHeadSetup>[] = [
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
            key: "feeSubHeadName",
            header: "Fee Sub Head Name",
            className: "min-w-[220px]",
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
                        Fee Sub Head Setup
                    </h1>

                    <p className="text-muted mt-1 text-sm">
                        Manage fee sub heads and their status.
                    </p>
                </div>

                <Button
                    type="submit"
                    onClick={handleCreate}
                >
                    Add Fee Sub Head
                </Button>
            </div>

            {/* Fee Sub Head Table */}
            <DataTable<IFeeSubHeadSetup>
                data={feeSubHeadsData?.items ?? []}
                columns={columns}
                rowKey="id"
                emptyMessage="No fee sub heads found."
                pagination={pagination}
                actions={{
                    view: handleView,
                    edit: handleEdit,
                    delete: handleDelete,
                }}
            />

            {/* Add / Edit Fee Sub Head Modal */}
            <AddFeeSubHeadSetup
                open={openModal}
                onClose={() => {
                    setOpenModal(false);
                    setSelectedFeeSubHead(null);
                }}
                onSubmit={handleSaveFeeSubHead}
                feeSubHeadItem={selectedFeeSubHead}
                isLoading={isCreating || isUpdating}
            />
        </div>
    );
}
