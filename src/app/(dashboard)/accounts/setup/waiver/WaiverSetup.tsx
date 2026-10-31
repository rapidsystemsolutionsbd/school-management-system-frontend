"use client";

import { useState } from "react";
import { ReceiptText, } from "lucide-react";

import { Button } from "@/components/common/buttons";
import { DataTable, type TableColumn, } from "@/components/common/tables";

import AddWaiverSetup from "./AddWaiver";
import { IWaiverSetupSchemaForm } from "./waiver-setup.schema";
import { IWaiverSetupSchema } from "./waiver-setup.types";



const initialWaivers: IWaiverSetupSchema[] = [
    {
        id: "fee-head-001",
        waiverName: "Admission Fee",
        sl: 1,
        isActive: true,
        createdAt: "2026-01-01T00:00:00Z",
    },
    {
        id: "fee-head-002",
        waiverName: "Monthly Tuition Fee",
        sl: 2,
        isActive: true,
        createdAt: "2026-01-02T00:00:00Z",
    },
    {
        id: "fee-head-003",
        waiverName: "Examination Fee",
        sl: 3,
        isActive: false,
        createdAt: "2026-01-03T00:00:00Z",
    },
];

export default function WaiverSetup() {
    const [waivers, setWaivers] =
        useState<IWaiverSetupSchema[]>(initialWaivers);

    const [openModal, setOpenModal] = useState(false);

    const [selectedWaiver, setSelectedWaiver] =
        useState<IWaiverSetupSchema | null>(null);

    const handleCreate = () => {
        setSelectedWaiver(null);
        setOpenModal(true);
    };

    const handleEdit = (item: IWaiverSetupSchema) => {
        setSelectedWaiver(item);
        setOpenModal(true);
    };

    const handleView = (item: IWaiverSetupSchema) => {
        console.log("View waiver:", item);
    };

    const handleDelete = (item: IWaiverSetupSchema) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete waiver "${item.waiverName}"?`
        );

        if (!confirmed) return;

        setWaivers((previous) =>
            previous.filter((waiver) => waiver.id !== item.id)
        );
    };

    const handleSaveWaiver = (
        values: IWaiverSetupSchemaForm,
        id?: string
    ) => {
        const payload = {
            waiverName: values.waiverName.trim(),
            sl: Number(values.sl),
            isActive: values.isActive,
        };

        if (id) {
            // TODO: Replace with RTK Query update mutation.
            setWaivers((previous) =>
                previous.map((item) =>
                    item.id === id
                        ? { ...item, ...payload }
                        : item
                )
            );
        } else {
            // TODO: Replace with RTK Query create mutation.
            const newWaiver: IWaiverSetupSchema = {
                id: crypto.randomUUID(),
                ...payload,
                createdAt: new Date().toISOString(),
            };

            setWaivers((previous) => [
                ...previous,
                newWaiver,
            ]);
        }

        setOpenModal(false);
        setSelectedWaiver(null);
    };

    const columns: TableColumn<IWaiverSetupSchema>[] = [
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
            {/* Page Sub Header */}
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
            <DataTable<IWaiverSetupSchema>
                data={[...waivers].sort(
                    (a, b) => a.sl - b.sl
                )}
                columns={columns}
                rowKey="id"
                emptyMessage="No waivers found."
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

            {/* Add / Edit Waiver Modal */}
            <AddWaiverSetup
                open={openModal}
                onClose={() => {
                    setOpenModal(false);
                    setSelectedWaiver(null);
                }}
                onSubmit={handleSaveWaiver}
                waiverItem={selectedWaiver}
            />
        </div>
    );
}
