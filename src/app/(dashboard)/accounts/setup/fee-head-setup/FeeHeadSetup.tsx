"use client";

import { useState } from "react";
import { ReceiptText } from "lucide-react";

import { Button } from "@/components/common/buttons";
import {
    DataTable,
    type TableColumn,
} from "@/components/common/tables";

import AddFeeHeadSetup from "./AddFeeHeadSetup";

import type {
    IFeeHeadSetupSchema,
} from "./fee-head-setup.types";
import { IFeeHeadSetupSchemaForm } from "./fee-head-setup.schema";

const initialFeeHeads: IFeeHeadSetupSchema[] = [
    {
        id: "fee-head-001",
        feeHeadName: "Admission Fee",
        sl: 1,
        isActive: true,
        createdAt: "2026-01-01T00:00:00Z",
    },
    {
        id: "fee-head-002",
        feeHeadName: "Monthly Tuition Fee",
        sl: 2,
        isActive: true,
        createdAt: "2026-01-02T00:00:00Z",
    },
    {
        id: "fee-head-003",
        feeHeadName: "Examination Fee",
        sl: 3,
        isActive: false,
        createdAt: "2026-01-03T00:00:00Z",
    },
];

export default function FeeHeadSetup() {
    const [feeHeads, setFeeHeads] =
        useState<IFeeHeadSetupSchema[]>(initialFeeHeads);

    const [openModal, setOpenModal] = useState(false);

    const [selectedFeeHead, setSelectedFeeHead] =
        useState<IFeeHeadSetupSchema | null>(null);

    const handleCreate = () => {
        setSelectedFeeHead(null);
        setOpenModal(true);
    };

    const handleEdit = (item: IFeeHeadSetupSchema) => {
        setSelectedFeeHead(item);
        setOpenModal(true);
    };

    const handleView = (item: IFeeHeadSetupSchema) => {
        console.log("View fee head:", item);
    };

    const handleDelete = (item: IFeeHeadSetupSchema) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete fee head "${item.feeHeadName}"?`
        );

        if (!confirmed) return;

        setFeeHeads((previous) =>
            previous.filter((feeHead) => feeHead.id !== item.id)
        );
    };

    const handleSaveFeeHead = (
        values: IFeeHeadSetupSchemaForm,
        id?: string
    ) => {
        const payload = {
            feeHeadName: values.feeHeadName.trim(),
            sl: Number(values.sl),
            isActive: values.isActive,
        };

        if (id) {
            // TODO: Replace with RTK Query update mutation.
            setFeeHeads((previous) =>
                previous.map((item) =>
                    item.id === id
                        ? { ...item, ...payload }
                        : item
                )
            );
        } else {
            // TODO: Replace with RTK Query create mutation.
            const newFeeHead: IFeeHeadSetupSchema = {
                id: crypto.randomUUID(),
                ...payload,
                createdAt: new Date().toISOString(),
            };

            setFeeHeads((previous) => [
                ...previous,
                newFeeHead,
            ]);
        }

        setOpenModal(false);
        setSelectedFeeHead(null);
    };

    const columns: TableColumn<IFeeHeadSetupSchema>[] = [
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
            <DataTable<IFeeHeadSetupSchema>
                data={[...feeHeads].sort(
                    (a, b) => a.sl - b.sl
                )}
                columns={columns}
                rowKey="id"
                emptyMessage="No fee heads found."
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

            {/* Add / Edit Fee Head Modal */}
            <AddFeeHeadSetup
                open={openModal}
                onClose={() => {
                    setOpenModal(false);
                    setSelectedFeeHead(null);
                }}
                onSubmit={handleSaveFeeHead}
                feeHeadItem={selectedFeeHead}
            />
        </div>
    );
}
