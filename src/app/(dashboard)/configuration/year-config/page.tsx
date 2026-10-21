"use client";

import { useMemo, useState } from "react";
import {
    CalendarDays,
    CheckCircle2,
    CircleX,
} from "lucide-react";

import { Button } from "@/components/common/buttons";
import {
    DataTable,
    type TableColumn,
} from "@/components/common/tables";

import AddYear from "./AddYear";

import type {
    IYearConfiguration,
    IYearConfigurationForm,
} from "./year-configuration.types";

const initialYears: IYearConfiguration[] = [
    {
        id: "year-001",
        yearName: "2026",
        sl: 1,
        isActive: true,
        createdAt: "2026-01-01T00:00:00Z",
    },
    {
        id: "year-002",
        yearName: "2027",
        sl: 2,
        isActive: false,
        createdAt: "2026-09-27T13:00:00Z",
    },
];

export default function YearConfigurationPage() {
    const [years, setYears] =
        useState<IYearConfiguration[]>(initialYears);

    const [openModal, setOpenModal] = useState(false);

    const [selectedYear, setSelectedYear] =
        useState<IYearConfiguration | null>(null);

    const activeYears = useMemo(
        () => years.filter((item) => item.isActive).length,
        [years]
    );

    const inactiveYears = years.length - activeYears;

    const handleCreate = () => {
        setSelectedYear(null);
        setOpenModal(true);
    };

    const handleEdit = (item: IYearConfiguration) => {
        setSelectedYear(item);
        setOpenModal(true);
    };

    const handleView = (item: IYearConfiguration) => {
        console.log("View year:", item);
    };

    const handleDelete = (item: IYearConfiguration) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete academic year "${item.yearName}"?`
        );

        if (!confirmed) return;

        setYears((previous) =>
            previous.filter((year) => year.id !== item.id)
        );
    };

    const handleSaveYear = (
        values: IYearConfigurationForm,
        id?: string
    ) => {
        const payload = {
            yearName: values.yearName.trim(),
            sl: Number(values.sl),
            isActive: values.isActive,
        };

        if (id) {
            // TODO: Replace with RTK Query update mutation.
            setYears((previous) =>
                previous.map((item) =>
                    item.id === id ? { ...item, ...payload } : item
                )
            );
        } else {
            // TODO: Replace with RTK Query create mutation.
            // In production, use the ID and timestamps returned by the backend.
            const newYear: IYearConfiguration = {
                id: crypto.randomUUID(),
                ...payload,
                createdAt: new Date().toISOString(),
            };

            setYears((previous) => [...previous, newYear]);
        }

        setOpenModal(false);
        setSelectedYear(null);
    };

    const columns: TableColumn<IYearConfiguration>[] = [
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
            key: "yearName",
            header: "Academic Year",
            className: "min-w-[220px]",
            render: (value) => (
                <div className="flex items-center gap-3">
                    <div className="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
                        <CalendarDays className="size-5" />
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
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-foreground text-2xl font-bold tracking-tight">
                        Year Configuration
                    </h1>

                    <p className="text-muted mt-1 text-sm">
                        Manage academic years and their status.
                    </p>
                </div>

                <Button type="submit" size="md" onClick={handleCreate}>
                    Add Year
                </Button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="border-border bg-card rounded-xl border p-4">
                    <div className="flex items-center gap-3">
                        <div className="bg-primary/10 text-primary flex size-10 items-center justify-center rounded-lg">
                            <CalendarDays className="size-5" />
                        </div>

                        <div>
                            <p className="text-muted text-sm">Total Years</p>
                            <p className="text-foreground mt-1 text-2xl font-bold">
                                {years.length}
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
                            <p className="text-muted text-sm">Active Years</p>
                            <p className="text-success mt-1 text-2xl font-bold">
                                {activeYears}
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
                            <p className="text-muted text-sm">Inactive Years</p>
                            <p className="text-danger mt-1 text-2xl font-bold">
                                {inactiveYears}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <DataTable<IYearConfiguration>
                data={[...years].sort((a, b) => a.sl - b.sl)}
                columns={columns}
                rowKey="id"
                emptyMessage="No academic years found."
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

            <AddYear
                open={openModal}
                onClose={() => {
                    setOpenModal(false);
                    setSelectedYear(null);
                }}
                onSubmit={handleSaveYear}
                yearItem={selectedYear}
            />
        </div>
    );
}