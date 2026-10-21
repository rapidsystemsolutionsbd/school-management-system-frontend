"use client";

import { useMemo, useState } from "react";
import {
    BookOpen,
    CheckCircle2,
    CircleX,
    Layers3,
} from "lucide-react";

import { Button } from "@/components/common/buttons";
import {
    DataTable,
    type TableColumn,
} from "@/components/common/tables";

import AddShift from "./AddShift";

import type {
    IShiftConfiguration,
    IShiftConfigurationForm,
} from "./shift-configuration.types";

const initialShiftes: IShiftConfiguration[] = [
    {
        id: "shift-001",
        shiftName: "Shift 6",
        sl: 6,
        isActive: true,
        createdAt: "2026-09-27T12:55:00Z",
    },
    {
        id: "shift-002",
        shiftName: "Shift 7",
        sl: 7,
        isActive: true,
        createdAt: "2026-09-27T13:00:00Z",
    },
    {
        id: "shift-003",
        shiftName: "Shift 8",
        sl: 8,
        isActive: true,
        createdAt: "2026-09-27T13:05:00Z",
    },
    {
        id: "shift-004",
        shiftName: "Shift 9",
        sl: 9,
        isActive: false,
        createdAt: "2026-09-27T13:10:00Z",
    },
    {
        id: "shift-005",
        shiftName: "Shift 10",
        sl: 10,
        isActive: true,
        createdAt: "2026-09-28T09:15:00Z",
    },
];

export default function ShiftConfigurationPage() {
    const [shiftes, setShiftes] =
        useState<IShiftConfiguration[]>(initialShiftes);

    const [openModal, setOpenModal] = useState(false);

    const [selectedShift, setSelectedShift] =
        useState<IShiftConfiguration | null>(null);

    const activeShiftes = useMemo(
        () => shiftes.filter((item) => item.isActive).length,
        [shiftes]
    );

    const inactiveShiftes = shiftes.length - activeShiftes;

    const handleCreate = () => {
        setSelectedShift(null);
        setOpenModal(true);
    };

    const handleEdit = (shiftItem: IShiftConfiguration) => {
        setSelectedShift(shiftItem);
        setOpenModal(true);
    };

    const handleView = (shiftItem: IShiftConfiguration) => {
        console.log("View shhift:", shiftItem);
    };

    const handleDelete = (shiftItem: IShiftConfiguration) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${shiftItem.shiftName}"?`
        );

        if (!confirmed) return;

        setShiftes((previous) =>
            previous.filter((item) => item.id !== shiftItem.id)
        );
    };

    const handleSaveShift = (
        values: IShiftConfigurationForm,
        id?: string
    ) => {
        const payload: IShiftConfigurationForm = {
            shiftName: values.shiftName.trim(),
            sl: values.sl.trim(),
            isActive: values.isActive,
        };

        if (id) {
            // TODO: RTK Query update mutation
            console.log("Update Shift:", id, payload);
        } else {
            // TODO: RTK Query create mutation
            console.log("Create Shift:", payload);
        }

        setOpenModal(false);
        setSelectedShift(null);
    };

    const columns: TableColumn<IShiftConfiguration>[] = [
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
            key: "className",
            header: "Shift Name",
            className: "min-w-[220px]",
            render: (value, row) => (
                <div className="flex items-center gap-3">
                    <div className="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
                        <BookOpen className="size-5" />
                    </div>

                    <div className="min-w-0">
                        <p className="text-foreground truncate font-semibold">
                            {String(value)}
                        </p>

                        {/* <p className="text-muted truncate text-xs">
                            ID: {row.id}
                        </p> */}
                    </div>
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
                        Shift Configuration
                    </h1>

                    <p className="text-muted mt-1 text-sm">
                        Manage shift names, serial numbers, and status.
                    </p>
                </div>

                <Button
                    type="submit"
                    size="md"
                    onClick={handleCreate}
                >
                    Add Shift
                </Button>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="border-border bg-card rounded-xl border p-4">
                    <div className="flex items-center gap-3">
                        <div className="bg-primary/10 text-primary flex size-10 items-center justify-center rounded-lg">
                            <Layers3 className="size-5" />
                        </div>

                        <div>
                            <p className="text-muted text-sm">
                                Total Shiftes
                            </p>

                            <p className="text-foreground mt-1 text-2xl font-bold">
                                {shiftes.length}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="border-border bg-card rounded-xl border p-4">
                    <div className="flex items-center gap-3">
                        <div className="bg-success/10 text-success flex size-10 items-center justify-center rounded-lg">
                            <CheckCircle2 className="size-5" />
                        </div>

                        <div>
                            <p className="text-muted text-sm">
                                Active Shiftes
                            </p>

                            <p className="text-success mt-1 text-2xl font-bold">
                                {activeShiftes}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="border-border bg-card rounded-xl border p-4">
                    <div className="flex items-center gap-3">
                        <div className="bg-danger/10 text-danger flex size-10 items-center justify-center rounded-lg">
                            <CircleX className="size-5" />
                        </div>

                        <div>
                            <p className="text-muted text-sm">
                                Inactive Shiftes
                            </p>

                            <p className="text-danger mt-1 text-2xl font-bold">
                                {inactiveShiftes}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Reusable DataTable */}
            <DataTable<IShiftConfiguration>
                data={[...shiftes].sort((a, b) => a.sl - b.sl)}
                columns={columns}
                rowKey="id"
                emptyMessage="No shiftes found."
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

            {/* Create / Edit Modal */}
            <AddShift
                open={openModal}
                onClose={() => {
                    setOpenModal(false);
                    setSelectedShift(null);
                }}
                onSubmit={handleSaveShift}
                shiftItem={selectedShift}
            />
        </div>
    );
}