
"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Clock3, Layers3 } from "lucide-react";

import { Button } from "@/components/common/buttons";
import {
    DataTable,
    type TableColumn,
} from "@/components/common/tables";

import AddPeriod from "./AddPeriod";
import type { IPeriodConfigurationForm } from "./period.schema";
import { periodOptions } from "./period.constants";
import { sectionOptions } from "@/features/students/student.constants";

interface IPeriodConfiguration extends IPeriodConfigurationForm {
    id: string;
    createdAt: string;
}

export default function PeriodConfigurationPage() {
    const [periods, setPeriods] = useState<IPeriodConfiguration[]>([]);
    const [openModal, setOpenModal] = useState(false);
    const [selectedPeriod, setSelectedPeriod] =
        useState<IPeriodConfiguration | null>(null);

    const assignedSections = useMemo(
        () => new Set(periods.flatMap((item) => item.sectionIds)).size,
        [periods]
    );

    const handleCreate = () => {
        setSelectedPeriod(null);
        setOpenModal(true);
    };

    const handleEdit = (item: IPeriodConfiguration) => {
        setSelectedPeriod(item);
        setOpenModal(true);
    };

    const handleClose = () => {
        setOpenModal(false);
        setSelectedPeriod(null);
    };

    const handleSubmit = (values: IPeriodConfigurationForm) => {
        if (selectedPeriod) {
            setPeriods((previous) =>
                previous.map((item) =>
                    item.id === selectedPeriod.id
                        ? { ...item, ...values }
                        : item
                )
            );
        } else {
            setPeriods((previous) => [
                ...previous,
                {
                    ...values,
                    id: crypto.randomUUID(),
                    createdAt: new Date().toISOString(),
                },
            ]);
        }

        handleClose();
    };

    const handleDelete = (item: IPeriodConfiguration) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this period?"
        );

        if (!confirmed) return;

        setPeriods((previous) =>
            previous.filter((period) => period.id !== item.id)
        );
    };

    const getPeriodName = (id: string) =>
        periodOptions.find((item) => item.id === id)?.name ?? id;

    const getSectionNames = (ids: string[]) =>
        ids
            .map(
                (id) =>
                    sectionOptions.find((section) => section.id === id)?.name ??
                    id
            )
            .join(", ");

    const columns: TableColumn<IPeriodConfiguration>[] = [
        {
            key: "period",
            header: "Period",
            render: (value) => (
                <div className="flex items-center gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Clock3 className="size-4" />
                    </div>
                    <span className="font-medium text-foreground">
                        {getPeriodName(String(value))}
                    </span>
                </div>
            ),
        },
        {
            key: "startTime",
            header: "Start Time",
        },
        {
            key: "endTime",
            header: "End Time",
        },
        {
            key: "sectionIds",
            header: "Sections",
            className: "min-w-[200px]",
            render: (value) => (
                <span className="text-sm text-foreground">
                    {getSectionNames(value as string[]) || "-"}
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
                        Period Configuration
                    </h1>
                    <p className="mt-1 text-sm text-muted">
                        Manage attendance periods, timings, and assigned sections.
                    </p>
                </div>

                <Button type="submit" size="md" onClick={handleCreate}>
                    Add Period
                </Button>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <SummaryCard
                    title="Configured Periods"
                    value={periods.length}
                    icon={<Clock3 className="size-5" />}
                    color="primary"
                />

                <SummaryCard
                    title="Available Period Options"
                    value={periodOptions.length}
                    icon={<CheckCircle2 className="size-5" />}
                    color="success"
                />

                <SummaryCard
                    title="Assigned Sections"
                    value={assignedSections}
                    icon={<Layers3 className="size-5" />}
                    color="primary"
                />
            </div>

            {/* Period Table */}
            <DataTable<IPeriodConfiguration>
                data={[...periods].sort(
                    (a, b) =>
                        periodOptions.findIndex(
                            (item) => item.id === a.period
                        ) -
                        periodOptions.findIndex(
                            (item) => item.id === b.period
                        )
                )}
                columns={columns}
                rowKey="id"
                emptyMessage="No periods configured yet. Click Add Period to create one."
                pagination={{
                    mode: "client",
                    pageSize: 10,
                }}
                actions={{
                    edit: handleEdit,
                    delete: handleDelete,
                }}
            />

            {/* Add / Edit Modal */}
            <AddPeriod
                open={openModal}
                initialData={selectedPeriod}
                onClose={handleClose}
                onSubmit={handleSubmit}
            />
        </div>
    );
}

function SummaryCard({
    title,
    value,
    icon,
    color,
}: {
    title: string;
    value: number;
    icon: React.ReactNode;
    color: "primary" | "success";
}) {
    const styles = {
        primary: "bg-primary/10 text-primary",
        success: "bg-success/10 text-success",
    };

    return (
        <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-3">
                <div
                    className={`${styles[color]} flex size-10 items-center justify-center rounded-lg`}
                >
                    {icon}
                </div>

                <div>
                    <p className="text-sm text-muted">{title}</p>
                    <p className="mt-1 text-2xl font-bold text-foreground">
                        {value}
                    </p>
                </div>
            </div>
        </div>
    );
}
