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
    useGetAllFeeHeadsQuery,
    useCreateFeeHeadMutation,
    useUpdateFeeHeadMutation,
    useDeleteFeeHeadMutation,
} from "@/lib/api/feeHeadApi";
import AddFeeHeadSetup from "./AddFeeHeadSetup";
import { defaultPagination } from "@/app/(dashboard)/configuration/year-setup/year-setup.constants";
import { IFeeHeadSetup } from "./fee-head-setup.types";
import { IFeeHeadSetupForm } from "./fee-head-setup.schema";


export default function FeeHeadSetup() {
    // Pagination & Query
    const [page, setPage] = useState(defaultPagination.page);
    const [pageSize, setPageSize] = useState(defaultPagination.pageSize);

    const { data: feeHeadsData } = useGetAllFeeHeadsQuery({
        page,
        pageSize,
    });

    const pagination = {
        ...(feeHeadsData?.pagination || defaultPagination),
        page,
        pageSize,
        onPageChange: setPage,
        onPageSizeChange: (size: number) => {
            setPageSize(size);
            setPage(1);
        },
    };

    // Mutations
    const [createFeeHead, { isLoading: isCreating }] =
        useCreateFeeHeadMutation();

    const [updateFeeHead, { isLoading: isUpdating }] =
        useUpdateFeeHeadMutation();

    const [deleteFeeHead] = useDeleteFeeHeadMutation();

    // States
    const [openModal, setOpenModal] = useState(false);

    const [selectedFeeHead, setSelectedFeeHead] =
        useState<IFeeHeadSetup | null>(null);

    // Create Fee Head
    const handleCreate = () => {
        setSelectedFeeHead(null);
        setOpenModal(true);
    };

    // Edit Fee Head
    const handleEdit = (item: IFeeHeadSetup) => {
        setSelectedFeeHead(item);
        setOpenModal(true);
    };

    // View Fee Head
    const handleView = (item: IFeeHeadSetup) => {
        console.log("View fee head:", item);
    };

    // Delete Fee Head
    const handleDelete = async (item: IFeeHeadSetup) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete fee head "${item.feeHeadName}"?`
        );

        if (!confirmed) return;

        try {
            await deleteFeeHead(item.id).unwrap();

            toast.success("Fee head deleted successfully.");
        } catch (error) {
            getApiErrorMessage(error);
        }
    };

    // Create / Update Fee Head
    const handleSaveFeeHead = async (
        values: IFeeHeadSetupForm,
        id?: string
    ) => {
        const payload = {
            feeHeadName: values.feeHeadName.trim(),
            sl: Number(values.sl),
            isActive: values.isActive,
        };

        try {
            if (id) {
                await updateFeeHead({
                    id,
                    body: payload,
                }).unwrap();

                toast.success("Fee head updated successfully.");
            } else {
                await createFeeHead(payload).unwrap();

                toast.success("Fee head created successfully.");
            }

            setOpenModal(false);
            setSelectedFeeHead(null);
        } catch (error) {
            getApiErrorMessage(error);
        }
    };

    // Table Columns
    const columns: TableColumn<IFeeHeadSetup>[] = [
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
            key: "feeHeadName",
            header: "Fee Head Name",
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
                        Fee Head Setup
                    </h1>

                    <p className="text-muted mt-1 text-sm">
                        Manage fee heads and their status.
                    </p>
                </div>

                <Button
                    type="submit"
                    onClick={handleCreate}
                >
                    Add Fee Head
                </Button>
            </div>

            {/* Fee Head Table */}
            <DataTable<IFeeHeadSetup>
                data={feeHeadsData?.items ?? []}
                columns={columns}
                rowKey="id"
                emptyMessage="No fee heads found."
                pagination={pagination}
                actions={{
                    view: handleView,
                    edit: handleEdit,
                    delete: handleDelete,
                }}
            />

            {/* Add / Edit Modal */}
            <AddFeeHeadSetup
                open={openModal}
                onClose={() => {
                    setOpenModal(false);
                    setSelectedFeeHead(null);
                }}
                onSubmit={handleSaveFeeHead}
                feeHeadItem={selectedFeeHead}
                isLoading={isCreating || isUpdating}
            />
        </div>
    );
}