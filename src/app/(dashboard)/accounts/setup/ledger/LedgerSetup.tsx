"use client";

import { useState } from "react";
import { ReceiptText, } from "lucide-react";

import { Button } from "@/components/common/buttons";
import { DataTable, type TableColumn, } from "@/components/common/tables";

import AddLedgerSetup from "./AddLedger";
import { ILedgerSetupSchemaForm } from "./ledger-setup.schema";
import { ILedgerSetupSchema } from "./ledger-setup.types";



const initialLedgers: ILedgerSetupSchema[] = [
    {
        id: "fee-head-001",
        ledgerName: "Admission Fee",
        sl: 1,
        ledgerType: "cash",
        isActive: true,
        createdAt: "2026-01-01T00:00:00Z",
    },
    {
        id: "fee-head-002",
        ledgerName: "Monthly Tuition Fee",
        sl: 2,
        isActive: true,
        ledgerType: "income",
        createdAt: "2026-01-02T00:00:00Z",
    },
    {
        id: "fee-head-003",
        ledgerName: "Examination Fee",
        sl: 3,
        isActive: false,
        ledgerType: "expense",
        createdAt: "2026-01-03T00:00:00Z",
    },
];

export default function LedgerSetup() {
    const [ledgers, setLedgers] =
        useState<ILedgerSetupSchema[]>(initialLedgers);

    const [openModal, setOpenModal] = useState(false);

    const [selectedLedger, setSelectedLedger] =
        useState<ILedgerSetupSchema | null>(null);

    const handleCreate = () => {
        setSelectedLedger(null);
        setOpenModal(true);
    };

    const handleEdit = (item: ILedgerSetupSchema) => {
        setSelectedLedger(item);
        setOpenModal(true);
    };

    const handleView = (item: ILedgerSetupSchema) => {
        console.log("View ledger:", item);
    };

    const handleDelete = (item: ILedgerSetupSchema) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete ledger "${item.ledgerName}"?`
        );

        if (!confirmed) return;

        setLedgers((previous) =>
            previous.filter((ledger) => ledger.id !== item.id)
        );
    };

    const handleSaveLedger = (
        values: ILedgerSetupSchemaForm,
        id?: string
    ) => {
        const payload = {
            ledgerName: values.ledgerName.trim(),
            sl: Number(values.sl),
            ledgerType: values.ledgerType,
            isActive: values.isActive,
        };

        if (id) {
            // TODO: Replace with RTK Query update mutation.
            setLedgers((previous) =>
                previous.map((item) =>
                    item.id === id
                        ? { ...item, ...payload }
                        : item
                )
            );
        } else {
            // TODO: Replace with RTK Query create mutation.
            const newLedger: ILedgerSetupSchema = {
                id: crypto.randomUUID(),
                ...payload,
                createdAt: new Date().toISOString(),
            };

            setLedgers((previous) => [
                ...previous,
                newLedger,
            ]);
        }

        setOpenModal(false);
        setSelectedLedger(null);
    };

    const columns: TableColumn<ILedgerSetupSchema>[] = [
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
            {/* Page Sub Header */}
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
            <DataTable<ILedgerSetupSchema>
                data={[...ledgers].sort(
                    (a, b) => a.sl - b.sl
                )}
                columns={columns}
                rowKey="id"
                emptyMessage="No ledgers found."
                pagination={{
                    mode: "client",
                    pageSize: 10,
                }}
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
            />
        </div>
    );
}
