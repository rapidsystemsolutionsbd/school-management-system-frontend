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

import AddClass from "./AddClass";

import type {
    IClassConfiguration,
    IClassConfigurationForm,
} from "./class-configuration.types";

const initialClasses: IClassConfiguration[] = [
    {
        id: "class-001",
        className: "Class 6",
        sl: 6,
        isActive: true,
        createdAt: "2026-09-27T12:55:00Z",
    },
    {
        id: "class-002",
        className: "Class 7",
        sl: 7,
        isActive: true,
        createdAt: "2026-09-27T13:00:00Z",
    },
    {
        id: "class-003",
        className: "Class 8",
        sl: 8,
        isActive: true,
        createdAt: "2026-09-27T13:05:00Z",
    },
    {
        id: "class-004",
        className: "Class 9",
        sl: 9,
        isActive: false,
        createdAt: "2026-09-27T13:10:00Z",
    },
    {
        id: "class-005",
        className: "Class 10",
        sl: 10,
        isActive: true,
        createdAt: "2026-09-28T09:15:00Z",
    },
];

export default function ClassConfigurationPage() {
    const [classes, setClasses] =
        useState<IClassConfiguration[]>(initialClasses);

    const [openModal, setOpenModal] = useState(false);

    const [selectedClass, setSelectedClass] =
        useState<IClassConfiguration | null>(null);

    const activeClasses = useMemo(
        () => classes.filter((item) => item.isActive).length,
        [classes]
    );

    const inactiveClasses = classes.length - activeClasses;

    const handleCreate = () => {
        setSelectedClass(null);
        setOpenModal(true);
    };

    const handleEdit = (classItem: IClassConfiguration) => {
        setSelectedClass(classItem);
        setOpenModal(true);
    };

    const handleView = (classItem: IClassConfiguration) => {
        console.log("View class:", classItem);
    };

    const handleDelete = (classItem: IClassConfiguration) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${classItem.className}"?`
        );

        if (!confirmed) return;

        setClasses((previous) =>
            previous.filter((item) => item.id !== classItem.id)
        );
    };

    const handleSaveClass = (
        values: IClassConfigurationForm,
        id?: string
    ) => {
        const payload: IClassConfigurationForm = {
            className: values.className.trim(),
            sl: values.sl.trim(),
            isActive: values.isActive,
        };

        if (id) {
            // TODO: RTK Query update mutation
            console.log("Update Class:", id, payload);
        } else {
            // TODO: RTK Query create mutation
            console.log("Create Class:", payload);
        }

        setOpenModal(false);
        setSelectedClass(null);
    };

    const columns: TableColumn<IClassConfiguration>[] = [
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
            header: "Class Name",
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
                        Class Configuration
                    </h1>

                    <p className="text-muted mt-1 text-sm">
                        Manage class names, serial numbers, and status.
                    </p>
                </div>

                <Button
                    type="submit"
                    size="md"
                    onClick={handleCreate}
                >
                    Add Class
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
                                Total Classes
                            </p>

                            <p className="text-foreground mt-1 text-2xl font-bold">
                                {classes.length}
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
                                Active Classes
                            </p>

                            <p className="text-success mt-1 text-2xl font-bold">
                                {activeClasses}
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
                                Inactive Classes
                            </p>

                            <p className="text-danger mt-1 text-2xl font-bold">
                                {inactiveClasses}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Reusable DataTable */}
            <DataTable<IClassConfiguration>
                data={[...classes].sort((a, b) => a.sl - b.sl)}
                columns={columns}
                rowKey="id"
                emptyMessage="No classes found."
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
            <AddClass
                open={openModal}
                onClose={() => {
                    setOpenModal(false);
                    setSelectedClass(null);
                }}
                onSubmit={handleSaveClass}
                classItem={selectedClass}
            />
        </div>
    );
}