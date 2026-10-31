"use client";

import { useMemo, useState } from "react";
import { ReceiptText, } from "lucide-react";

import { Button } from "@/components/common/buttons";
import {
    DataTable,
    type TableColumn,
} from "@/components/common/tables";

import AddFeeSubHeadSetup from "./AddFeeSubHeadSetup";
import { IFeeSubHeadSetupSchema } from "./fee-sub-head-setup.types";
import { IFeeSubHeadSetupSchemaForm } from "./fee-sub-head-setup.schema";



const initialFeeSubHeads: IFeeSubHeadSetupSchema[] = [
    {
        id: "fee-head-001",
        feeSubHeadName: "Admission Fee",
        sl: 1,
        isActive: true,
        createdAt: "2026-01-01T00:00:00Z",
    },
    {
        id: "fee-head-002",
        feeSubHeadName: "Monthly Tuition Fee",
        sl: 2,
        isActive: true,
        createdAt: "2026-01-02T00:00:00Z",
    },
    {
        id: "fee-head-003",
        feeSubHeadName: "Examination Fee",
        sl: 3,
        isActive: false,
        createdAt: "2026-01-03T00:00:00Z",
    },
];

export default function FeeSubHeadSetup() {
    const [feeSubHeads, setFeeSubHeads] =
        useState<IFeeSubHeadSetupSchema[]>(initialFeeSubHeads);

    const [openModal, setOpenModal] = useState(false);

    const [selectedFeeSubHead, setSelectedFeeSubHead] =
        useState<IFeeSubHeadSetupSchema | null>(null);

    const handleCreate = () => {
        setSelectedFeeSubHead(null);
        setOpenModal(true);
    };

    const handleEdit = (item: IFeeSubHeadSetupSchema) => {
        setSelectedFeeSubHead(item);
        setOpenModal(true);
    };

    const handleView = (item: IFeeSubHeadSetupSchema) => {
        console.log("View fee sub head:", item);
    };

    const handleDelete = (item: IFeeSubHeadSetupSchema) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete fee sub head "${item.feeSubHeadName}"?`
        );

        if (!confirmed) return;

        setFeeSubHeads((previous) =>
            previous.filter((feeSubHead) => feeSubHead.id !== item.id)
        );
    };

    const handleSaveFeeSubHead = (
        values: IFeeSubHeadSetupSchemaForm,
        id?: string
    ) => {
        const payload = {
            feeSubHeadName: values.feeSubHeadName.trim(),
            sl: Number(values.sl),
            isActive: values.isActive,
        };

        if (id) {
            // TODO: Replace with RTK Query update mutation.
            setFeeSubHeads((previous) =>
                previous.map((item) =>
                    item.id === id
                        ? { ...item, ...payload }
                        : item
                )
            );
        } else {
            // TODO: Replace with RTK Query create mutation.
            const newFeeSubHead: IFeeSubHeadSetupSchema = {
                id: crypto.randomUUID(),
                ...payload,
                createdAt: new Date().toISOString(),
            };

            setFeeSubHeads((previous) => [
                ...previous,
                newFeeSubHead,
            ]);
        }

        setOpenModal(false);
        setSelectedFeeSubHead(null);
    };

    const columns: TableColumn<IFeeSubHeadSetupSchema>[] = [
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
            {/* Page Sub Header */}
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
            <DataTable<IFeeSubHeadSetupSchema>
                data={[...feeSubHeads].sort(
                    (a, b) => a.sl - b.sl
                )}
                columns={columns}
                rowKey="id"
                emptyMessage="No fee sub heads found."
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

            {/* Add / Edit Fee Sub Head Modal */}
            <AddFeeSubHeadSetup
                open={openModal}
                onClose={() => {
                    setOpenModal(false);
                    setSelectedFeeSubHead(null);
                }}
                onSubmit={handleSaveFeeSubHead}
                feeSubHeadItem={selectedFeeSubHead}
            />
        </div>
    );
}
