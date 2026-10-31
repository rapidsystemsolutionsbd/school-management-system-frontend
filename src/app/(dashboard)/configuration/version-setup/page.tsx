"use client";

import { useState } from "react";
import { Layers3 } from "lucide-react";

import { Button } from "@/components/common/buttons";
import {
    DataTable,
    type TableColumn,
} from "@/components/common/tables";

import AddVersion from "./AddVersion";

import type {
    IVersionSetup,
    IVersionSetupForm,
} from "./version-setup.types";

const initialVersions: IVersionSetup[] = [
    {
        id: "version-001",
        versionName: "Bangla Version",
        sl: 1,
        isActive: true,
        createdAt: "2026-09-27T12:55:00Z",
    },
    {
        id: "version-002",
        versionName: "English Version",
        sl: 2,
        isActive: true,
        createdAt: "2026-09-27T13:00:00Z",
    },
];

export default function VersionConfigurationPage() {
    const [versions, setVersions] =
        useState<IVersionSetup[]>(initialVersions);

    const [openModal, setOpenModal] = useState(false);

    const [selectedVersion, setSelectedVersion] =
        useState<IVersionSetup | null>(null);

    const handleCreate = () => {
        setSelectedVersion(null);
        setOpenModal(true);
    };

    const handleEdit = (item: IVersionSetup) => {
        setSelectedVersion(item);
        setOpenModal(true);
    };

    const handleView = (item: IVersionSetup) => {
        console.log("View version:", item);
    };

    const handleDelete = (item: IVersionSetup) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${item.versionName}"?`
        );

        if (!confirmed) return;

        setVersions((previous) =>
            previous.filter((version) => version.id !== item.id)
        );
    };

    const handleSaveVersion = (
        values: IVersionSetupForm,
        id?: string
    ) => {
        const payload = {
            versionName: values.versionName,
            sl: Number(values.sl),
            isActive: values.isActive,
        };


        if (id) {
            setVersions((previous) =>
                previous.map((item) =>
                    item.id === id ? { ...item, ...payload } : item
                )
            );
        } else {
            const newVersion: IVersionSetup = {
                id: crypto.randomUUID(),
                ...payload,
                createdAt: new Date().toISOString(),
            };

            setVersions((previous) => [...previous, newVersion]);
        }

        setOpenModal(false);
        setSelectedVersion(null);
    };

    const columns: TableColumn<IVersionSetup>[] = [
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
            key: "versionName",
            header: "Version Name",
            className: "min-w-[220px]",
            render: (value) => (
                <div className="flex items-center gap-3">
                    <div className="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
                        <Layers3 className="size-5" />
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
                        Version Configuration
                    </h1>
                    <p className="text-muted mt-1 text-sm">
                        Manage school versions and their status.
                    </p>
                </div>

                <Button
                    type="submit"
                    size="md"
                    onClick={handleCreate}
                >
                    Add Version
                </Button>
            </div>


            <DataTable<IVersionSetup>
                data={[...versions].sort((a, b) => a.sl - b.sl)}
                columns={columns}
                rowKey="id"
                emptyMessage="No versions found."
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

            <AddVersion
                open={openModal}
                onClose={() => {
                    setOpenModal(false);
                    setSelectedVersion(null);
                }}
                onSubmit={handleSaveVersion}
                versionItem={selectedVersion}
            />
        </div>
    );
}
