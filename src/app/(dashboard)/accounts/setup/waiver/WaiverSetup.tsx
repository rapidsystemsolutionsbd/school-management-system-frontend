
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
    useGetAllWaiversQuery,
    useCreateWaiverMutation,
    useUpdateWaiverMutation,
    useDeleteWaiverMutation,
} from "@/lib/api/waiverApi";
import AddWaiverSetup from "./AddWaiver";
import { defaultPagination } from "@/app/(dashboard)/configuration/year-setup/year-setup.constants";
import type { IWaiverSetup } from "./waiver-setup.types";
import type { IWaiverSetupForm } from "./waiver-setup.schema";

export default function WaiverSetup() {
    // Pagination & Query
    const [page, setPage] = useState(defaultPagination.page);
    const [pageSize, setPageSize] = useState(defaultPagination.pageSize);

    const { data: waiversData } = useGetAllWaiversQuery({
        page,
        pageSize,
    });

    const pagination = {
        ...(waiversData?.pagination || defaultPagination),
        page,
        pageSize,
        onPageChange: setPage,
        onPageSizeChange: (size: number) => {
            setPageSize(size);
            setPage(1);
        },
    };

    // Mutations
    const [createWaiver, { isLoading: isCreating }] =
        useCreateWaiverMutation();

    const [updateWaiver, { isLoading: isUpdating }] =
        useUpdateWaiverMutation();

    const [deleteWaiver] = useDeleteWaiverMutation();

    // States
    const [openModal, setOpenModal] = useState(false);

    const [selectedWaiver, setSelectedWaiver] =
        useState<IWaiverSetup | null>(null);

    // Create Waiver
    const handleCreate = () => {
        setSelectedWaiver(null);
        setOpenModal(true);
    };

    // Edit Waiver
    const handleEdit = (item: IWaiverSetup) => {
        setSelectedWaiver(item);
        setOpenModal(true);
    };

    // View Waiver
    const handleView = (item: IWaiverSetup) => {
        console.log("View waiver:", item);
    };

    // Delete Waiver
    const handleDelete = async (item: IWaiverSetup) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete waiver "${item.waiverName}"?`
        );

        if (!confirmed) return;

        try {
            await deleteWaiver(item.id).unwrap();

            toast.success("Waiver deleted successfully.");
        } catch (error) {
            getApiErrorMessage(error);
        }
    };

    // Create / Update Waiver
    const handleSaveWaiver = async (
        values: IWaiverSetupForm,
        id?: string
    ) => {
        const payload = {
            waiverName: values.waiverName.trim(),
            sl: Number(values.sl),
            isActive: values.isActive,
        };

        try {
            if (id) {
                await updateWaiver({
                    id,
                    body: payload,
                }).unwrap();

                toast.success("Waiver updated successfully.");
            } else {
                await createWaiver(payload).unwrap();

                toast.success("Waiver created successfully.");
            }

            setOpenModal(false);
            setSelectedWaiver(null);
        } catch (error) {
            getApiErrorMessage(error);
        }
    };

    // Table Columns
    const columns: TableColumn<IWaiverSetup>[] = [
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
            key: "waiverName",
            header: "Waiver Name",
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
                        Waiver Setup
                    </h1>

                    <p className="text-muted mt-1 text-sm">
                        Manage waivers and their status.
                    </p>
                </div>

                <Button
                    type="submit"
                    onClick={handleCreate}
                >
                    Add Waiver
                </Button>
            </div>

            {/* Waiver Table */}
            <DataTable<IWaiverSetup>
                data={waiversData?.items ?? []}
                columns={columns}
                rowKey="id"
                emptyMessage="No waivers found."
                pagination={pagination}
                actions={{
                    view: handleView,
                    edit: handleEdit,
                    delete: handleDelete,
                }}
            />

            {/* Add / Edit Waiver Modal */}
            <AddWaiverSetup
                open={openModal}
                onClose={() => {
                    setOpenModal(false);
                    setSelectedWaiver(null);
                }}
                onSubmit={handleSaveWaiver}
                waiverItem={selectedWaiver}
                isLoading={isCreating || isUpdating}
            />
        </div>
    );
}
