"use client";

import { useMemo, useState } from "react";
import {
    CheckCircle2,
    CircleX,
    Layers3,
} from "lucide-react";

import { Button } from "@/components/common/buttons";
import {
    DataTable,
    type TableColumn,
} from "@/components/common/tables";

import AddClassConfiguration from "./AddClassConfiguration";

import {
    classOptions,
    versionOptions,
    shiftOptions,
    sectionOptions,
} from "./class-configuration.constants";

import type {
    IClassConfiguration,
    IClassConfigurationForm,
    ISetupOption,
} from "./class-configuration.types";

const initialConfigurations: IClassConfiguration[] = [
    {
        id: "config-001",
        classId: "class-001",
        versionId: "version-001",
        shiftId: "shift-001",
        sectionId: "section-001",
        roomNumber: "101",
        isActive: true,
        createdAt: "2026-10-01T09:00:00Z",
    },
    {
        id: "config-002",
        classId: "class-001",
        versionId: "version-001",
        shiftId: "shift-001",
        sectionId: "section-002",
        roomNumber: "102",
        isActive: true,
        createdAt: "2026-10-01T09:05:00Z",
    },
    {
        id: "config-003",
        classId: "class-002",
        versionId: "version-002",
        shiftId: "shift-002",
        sectionId: "section-003",
        roomNumber: "",
        isActive: false,
        createdAt: "2026-10-01T09:10:00Z",
    },
];

export default function ClassConfigurationPage() {
    const [configurations, setConfigurations] =
        useState<IClassConfiguration[]>(initialConfigurations);

    const [openModal, setOpenModal] = useState(false);

    const [selectedConfiguration, setSelectedConfiguration] =
        useState<IClassConfiguration | null>(null);

    const activeCount = useMemo(
        () =>
            configurations.filter((item) => item.isActive).length,
        [configurations]
    );

    const inactiveCount = configurations.length - activeCount;

    const getOptionName = (
        id: string,
        options: ISetupOption[]
    ) => options.find((item) => item.id === id)?.name ?? "—";

    const handleCreate = () => {
        setSelectedConfiguration(null);
        setOpenModal(true);
    };

    const handleEdit = (item: IClassConfiguration) => {
        setSelectedConfiguration(item);
        setOpenModal(true);
    };

    const handleView = (item: IClassConfiguration) => {
        console.log("View Class Configuration:", item);
    };

    const handleDelete = (item: IClassConfiguration) => {
        const className = getOptionName(item.classId, classOptions);
        const sectionName = getOptionName(
            item.sectionId,
            sectionOptions
        );

        const confirmed = window.confirm(
            `Delete configuration for ${className} - ${sectionName}?`
        );

        if (!confirmed) return;

        setConfigurations((previous) =>
            previous.filter((config) => config.id !== item.id)
        );
    };

    const handleSave = (
        values: IClassConfigurationForm,
        id?: string
    ) => {
        const payload: IClassConfigurationForm = {
            classId: values.classId,
            versionId: values.versionId,
            shiftId: values.shiftId,
            sectionId: values.sectionId,
            roomNumber: values.roomNumber.trim(),
            isActive: values.isActive,
        };

        if (id) {
            // TODO: Replace with RTK Query update mutation.
            console.log("Update Class Configuration:", id, payload);

            setConfigurations((previous) =>
                previous.map((item) =>
                    item.id === id
                        ? {
                            ...item,
                            ...payload,
                            updatedAt: new Date().toISOString(),
                        }
                        : item
                )
            );
        } else {
            // TODO: Replace with RTK Query create mutation.
            console.log("Create Class Configuration:", payload);

            const newConfiguration: IClassConfiguration = {
                ...payload,
                id: crypto.randomUUID(),
                createdAt: new Date().toISOString(),
            };

            setConfigurations((previous) => [
                ...previous,
                newConfiguration,
            ]);
        }

        setOpenModal(false);
        setSelectedConfiguration(null);
    };

    const columns: TableColumn<IClassConfiguration>[] = [
        {
            key: "classId",
            header: "Class Name",
            render: (value) => (
                <span className="text-foreground font-semibold">
                    {getOptionName(String(value), classOptions)}
                </span>
            ),
        },
        {
            key: "versionId",
            header: "Version",
            render: (value) => (
                <span className="text-foreground">
                    {getOptionName(String(value), versionOptions)}
                </span>
            ),
        },
        {
            key: "shiftId",
            header: "Shift",
            render: (value) => (
                <span className="text-foreground">
                    {getOptionName(String(value), shiftOptions)}
                </span>
            ),
        },
        {
            key: "sectionId",
            header: "Section",
            render: (value) => (
                <div className="flex items-center gap-2">
                    <div className="bg-primary/10 text-primary flex size-9 shrink-0 items-center justify-center rounded-lg">
                        <Layers3 className="size-4" />
                    </div>

                    <span className="text-foreground font-medium">
                        {getOptionName(String(value), sectionOptions)}
                    </span>
                </div>
            ),
        },
        {
            key: "roomNumber",
            header: "Room Number",
            render: (value) => (
                <span className="text-muted">
                    {String(value || "Not assigned")}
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
                        Class Configuration
                    </h1>

                    <p className="text-muted mt-1 text-sm">
                        Configure classes using existing class,
                        version, shift and section setups.
                    </p>
                </div>

                <Button
                    type="submit"
                    size="md"
                    onClick={handleCreate}
                >
                    Add Configuration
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
                                Total Configurations
                            </p>

                            <p className="text-foreground mt-1 text-2xl font-bold">
                                {configurations.length}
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
                                Active Configurations
                            </p>

                            <p className="text-success mt-1 text-2xl font-bold">
                                {activeCount}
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
                                Inactive Configurations
                            </p>

                            <p className="text-danger mt-1 text-2xl font-bold">
                                {inactiveCount}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* DataTable */}
            <DataTable<IClassConfiguration>
                data={configurations}
                columns={columns}
                rowKey="id"
                emptyMessage="No class configurations found."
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
            <AddClassConfiguration
                open={openModal}
                onClose={() => {
                    setOpenModal(false);
                    setSelectedConfiguration(null);
                }}
                onSubmit={handleSave}
                classItem={selectedConfiguration}
                classes={classOptions.filter((item) => item.isActive)}
                versions={versionOptions.filter((item) => item.isActive)}
                shifts={shiftOptions.filter((item) => item.isActive)}
                sections={sectionOptions.filter((item) => item.isActive)}
            />
        </div>
    );
}