
"use client";

import { useMemo, useState } from "react";
import {
    CheckCircle2,
    CircleX,
    Layers,
} from "lucide-react";

import { Button } from "@/components/common/buttons";
import {
    DataTable,
    type TableColumn,
} from "@/components/common/tables";

import AddSection from "./AddSection";

import type {
    ISectionConfiguration,
    ISectionConfigurationForm,
} from "./section-configuration.types";
import { IClassConfiguration } from "../class-config/class-configuration.types";


const initialSections: ISectionConfiguration[] = [
    {
        id: "section-001",
        sl: 1,
        className: "Class 6",
        sectionName: "Doyel",
        isActive: true,
        createdAt: "2026-09-27T12:55:00Z",
    },
    {
        id: "section-002",
        sl: 2,
        className: "Class 6",
        sectionName: "Payra",
        isActive: true,
        createdAt: "2026-09-27T13:00:00Z",
    },
    {
        id: "section-003",
        sl: 3,
        className: "Class 7",
        sectionName: "Tiya",
        isActive: true,
        createdAt: "2026-09-27T13:05:00Z",
    },
    {
        id: "section-004",
        sl: 4,
        className: "Class 7",
        sectionName: "Moyna",
        isActive: false,
        createdAt: "2026-09-27T13:10:00Z",
    },
];

const initialClasses: IClassConfiguration[] = [
    {
        id: "class-001",
        className: "Class 6",
        sl: 6,
        isActive: true,
    },
    {
        id: "class-002",
        className: "Class 7",
        sl: 7,
        isActive: true,
    },
    {
        id: "class-003",
        className: "Class 8",
        sl: 8,
        isActive: true,
    },
    {
        id: "class-004",
        className: "Class 9",
        sl: 9,
        isActive: false,
    },
    {
        id: "class-005",
        className: "Class 10",
        sl: 10,
        isActive: true,
    },
];

export default function SectionConfigurationPage() {
    const [sections, setSections] =
        useState<ISectionConfiguration[]>(initialSections);

    const [classes] =
        useState<IClassConfiguration[]>(initialClasses);

    const [openModal, setOpenModal] = useState(false);

    const [selectedSection, setSelectedSection] =
        useState<ISectionConfiguration | null>(null);

    const activeSections = useMemo(
        () => sections.filter((item) => item.isActive).length,
        [sections]
    );

    const inactiveSections = sections.length - activeSections;

    const classOptions = useMemo(
        () =>
            classes
                .filter((item) => item.isActive)
                .sort((a, b) => a.sl - b.sl)
                .map((item) => ({
                    label: item.className,
                    value: item.className,
                })),
        [classes]
    );

    const handleCreate = () => {
        setSelectedSection(null);
        setOpenModal(true);
    };

    const handleEdit = (sectionItem: ISectionConfiguration) => {
        setSelectedSection(sectionItem);
        setOpenModal(true);
    };

    const handleView = (sectionItem: ISectionConfiguration) => {
        console.log("View Section:", sectionItem);
    };

    const handleDelete = (sectionItem: ISectionConfiguration) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${sectionItem.sectionName}" from ${sectionItem.className}?`
        );

        if (!confirmed) return;

        setSections((previous) =>
            previous.filter((item) => item.id !== sectionItem.id)
        );
    };

    const handleSaveSection = (
        values: ISectionConfigurationForm,
        id?: string
    ) => {
        const payload: ISectionConfigurationForm = {
            sl: values.sl.trim(),
            className: values.className,
            sectionName: values.sectionName.trim(),
            isActive: values.isActive,
        };

        if (id) {
            // TODO: RTK Query update mutation
            console.log("Update Section:", id, payload);

            // Local update for UI testing.
            setSections((previous) =>
                previous.map((item) =>
                    item.id === id
                        ? {
                            ...item,
                            ...payload,
                            sl: Number(payload.sl),
                            updatedAt: new Date().toISOString(),
                        }
                        : item
                )
            );
        } else {
            // TODO: RTK Query create mutation
            console.log("Create Section:", payload);

            // Local creation for UI testing.
            const newSection: ISectionConfiguration = {
                ...payload,
                sl: Number(payload.sl),
                id: crypto.randomUUID(),
                createdAt: new Date().toISOString(),
            };

            setSections((previous) => [...previous, newSection]);
        }

        setOpenModal(false);
        setSelectedSection(null);
    };

    const columns: TableColumn<ISectionConfiguration>[] = [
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
            className: "min-w-[160px]",
            render: (value) => (
                <span className="text-foreground font-medium">
                    {String(value)}
                </span>
            ),
        },
        {
            key: "sectionName",
            header: "Section Name",
            className: "min-w-[200px]",
            render: (value) => (
                <div className="flex items-center gap-3">
                    <div className="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
                        <Layers className="size-5" />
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
                        Section Configuration
                    </h1>

                    <p className="text-muted mt-1 text-sm">
                        Manage class sections, serial numbers, and status.
                    </p>
                </div>

                <Button
                    type="submit"
                    size="md"
                    onClick={handleCreate}
                >
                    Add Section
                </Button>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="border-border bg-card rounded-xl border p-4">
                    <div className="flex items-center gap-3">
                        <div className="bg-primary/10 text-primary flex size-10 items-center justify-center rounded-lg">
                            <Layers className="size-5" />
                        </div>

                        <div>
                            <p className="text-muted text-sm">
                                Total Sections
                            </p>

                            <p className="text-foreground mt-1 text-2xl font-bold">
                                {sections.length}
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
                                Active Sections
                            </p>

                            <p className="text-success mt-1 text-2xl font-bold">
                                {activeSections}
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
                                Inactive Sections
                            </p>

                            <p className="text-danger mt-1 text-2xl font-bold">
                                {inactiveSections}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* DataTable */}
            <DataTable<ISectionConfiguration>
                data={[...sections].sort((a, b) => a.sl - b.sl)}
                columns={columns}
                rowKey="id"
                emptyMessage="No sections found."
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
            <AddSection
                open={openModal}
                onClose={() => {
                    setOpenModal(false);
                    setSelectedSection(null);
                }}
                onSubmit={handleSaveSection}
                sectionItem={selectedSection}
                classes={classOptions}
            />
        </div>
    );
}
