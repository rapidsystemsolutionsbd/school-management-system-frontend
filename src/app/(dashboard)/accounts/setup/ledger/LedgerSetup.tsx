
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
    useGetAllLedgersQuery,
    useCreateLedgerMutation,
    useUpdateLedgerMutation,
    useDeleteLedgerMutation,
} from "@/lib/api/ledgerApi";

import { defaultPagination } from "@/app/(dashboard)/configuration/year-setup/year-setup.constants";

import AddLedgerSetup from "./AddLedger";
import { ILedgerSetupForm } from "./ledger-setup.schema";
import { ILedgerSetup } from "./ledger-setup.types";

export default function LedgerSetup() {
    // Pagination & Query
    const [page, setPage] = useState(defaultPagination.page);
    const [pageSize, setPageSize] = useState(defaultPagination.pageSize);

    const { data: ledgersData } = useGetAllLedgersQuery({
        page,
        pageSize,
    });

    const pagination = {
        ...(ledgersData?.pagination || defaultPagination),
        page,
        pageSize,
        onPageChange: setPage,
        onPageSizeChange: (size: number) => {
            setPageSize(size);
            setPage(1);
        },
    };

    // Mutations
    const [createLedger, { isLoading: isCreating }] =
        useCreateLedgerMutation();

    const [updateLedger, { isLoading: isUpdating }] =
        useUpdateLedgerMutation();

    const [deleteLedger] = useDeleteLedgerMutation();

    // States
    const [openModal, setOpenModal] = useState(false);

    const [selectedLedger, setSelectedLedger] =
        useState<ILedgerSetup | null>(null);

    // Create Ledger
    const handleCreate = () => {
        setSelectedLedger(null);
        setOpenModal(true);
    };

    // Edit Ledger
    const handleEdit = (item: ILedgerSetup) => {
        setSelectedLedger(item);
        setOpenModal(true);
    };

    // View Ledger
    const handleView = (item: ILedgerSetup) => {
        console.log("View ledger:", item);
    };

    // Delete Ledger
    const handleDelete = async (item: ILedgerSetup) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete ledger "${item.ledgerName}"?`
        );

        if (!confirmed) return;

        try {
            await deleteLedger(item.id).unwrap();

            toast.success("Ledger deleted successfully.");
        } catch (error) {
            getApiErrorMessage(error);
        }
    };

    // Create / Update Ledger
    const handleSaveLedger = async (
        values: ILedgerSetupForm,
        id?: string
    ) => {
        const payload = {
            ledgerName: values.ledgerName.trim(),
            sl: Number(values.sl),
            ledgerType: values.ledgerType,
            isActive: values.isActive,
        };

        try {
            if (id) {
                await updateLedger({
                    id,
                    body: payload,
                }).unwrap();

                toast.success("Ledger updated successfully.");
            } else {
                await createLedger(payload).unwrap();

                toast.success("Ledger created successfully.");
            }

            setOpenModal(false);
            setSelectedLedger(null);
        } catch (error) {
            getApiErrorMessage(error);
        }
    };

    // Table Columns
    const columns: TableColumn<ILedgerSetup>[] = [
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
            key: "ledgerName",
            header: "Ledger Name",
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
            key: "ledgerType",
            header: "Ledger Type",
            render: (value) => (
                <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${value === "cash"
                        ? "bg-info/10 text-info"
                        : "bg-success/10 text-success"
                        }`}
                >
                    {String(value).charAt(0).toUpperCase() +
                        String(value).slice(1)}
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
                        Ledger Setup
                    </h1>

                    <p className="text-muted mt-1 text-sm">
                        Manage ledgers and their status.
                    </p>
                </div>

                <Button
                    type="submit"
                    onClick={handleCreate}
                >
                    Add Ledger
                </Button>
            </div>

            {/* Ledger Table */}
            <DataTable<ILedgerSetup>
                data={ledgersData?.items ?? []}
                columns={columns}
                rowKey="id"
                emptyMessage="No ledgers found."
                pagination={pagination}
                actions={{
                    view: handleView,
                    edit: handleEdit,
                    delete: handleDelete,
                }}
            />

            {/* Add / Edit Ledger Modal */}
            <AddLedgerSetup
                open={openModal}
                onClose={() => {
                    setOpenModal(false);
                    setSelectedLedger(null);
                }}
                onSubmit={handleSaveLedger}
                ledgerItem={selectedLedger}
                isLoading={isCreating || isUpdating}
            />
        </div>
    );
}
