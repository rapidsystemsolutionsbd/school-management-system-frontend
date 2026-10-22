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

import AddGroupConfiguration from "./AddGroupConfiguration";

import {
    classOptions,
    versionOptions,
    groupOptions,
} from "./group-configuration.constants";

import type {
    IGroupConfiguration,
    IGroupConfigurationForm,
} from "./group-configuration.types";
import type { ISetupOption } from "../class-config/class-configuration.types";

const initialConfigurations: IGroupConfiguration[] = [
    {
        id: "group-config-001",
        classId: "class-004",
        versionId: "version-001",
        groupIds: ["group-001", "group-002", "group-003"],
        createdAt: "2026-10-01T09:00:00Z",
    },
    {
        id: "group-config-002",
        classId: "class-005",
        versionId: "version-001",
        groupIds: ["group-001", "group-003"],
        createdAt: "2026-10-01T09:05:00Z",
    },
    {
        id: "group-config-003",
        classId: "class-005",
        versionId: "version-002",
        groupIds: ["group-001"],
        createdAt: "2026-10-01T09:10:00Z",
    },
];

export default function GroupConfigurationPage() {
    const [configurations, setConfigurations] =
        useState<IGroupConfiguration[]>(initialConfigurations);

    const [openModal, setOpenModal] = useState(false);

    const [selectedConfiguration, setSelectedConfiguration] =
        useState<IGroupConfiguration | null>(null);

    const activeCount = useMemo(
        () =>
            configurations.length,
        [configurations]
    );

    const inactiveCount = configurations.length - activeCount;

    const getOptionName = (
        id: string,
        options: ISetupOption[]
    ) => options.find((item) => item.id === id)?.name ?? "—";

    const getGroupNames = (ids: string[]) =>
        ids
            .map(
                (id) =>
                    groupOptions.find((group) => group.id === id)
                        ?.name
            )
            .filter((name): name is string => Boolean(name));

    const handleCreate = () => {
        setSelectedConfiguration(null);
        setOpenModal(true);
    };

    const handleEdit = (item: IGroupConfiguration) => {
        setSelectedConfiguration(item);
        setOpenModal(true);
    };

    const handleView = (item: IGroupConfiguration) => {
        console.log("View Group Configuration:", item);
    };

    const handleDelete = (item: IGroupConfiguration) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete the group configuration for ${getOptionName(item.classId, classOptions)}?`
        );

        if (!confirmed) return;

        setConfigurations((previous) =>
            previous.filter((config) => config.id !== item.id)
        );
    };

    const handleSave = (
        values: IGroupConfigurationForm,
        id?: string
    ) => {
        const isDuplicate = configurations.some(
            (item) =>
                item.id !== id &&
                item.classId === values.classId &&
                item.versionId === values.versionId
        );

        if (isDuplicate) {
            // Show your existing toast/error message
            return;
        }

        if (id) {
            setConfigurations((previous) =>
                previous.map((item) =>
                    item.id === id
                        ? { ...item, ...values }
                        : item
                )
            );
        } else {
            setConfigurations((previous) => [
                ...previous,
                {
                    id: crypto.randomUUID(),
                    ...values,
                },
            ]);
        }

        setOpenModal(false);

    };
    const columns: TableColumn<IGroupConfiguration>[] = [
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
            header: "Version Name",
            render: (value) => (
                <span className="text-foreground">
                    {getOptionName(String(value), versionOptions)}
                </span>
            ),
        },
        {
            key: "groupIds",
            header: "Group Names",
            className: "min-w-[260px]",
            render: (value) => {
                const names = getGroupNames(value as string[]);

                return (
                    <div className="flex flex-wrap gap-2">
                        {names.map((name) => (
                            <span
                                key={name}
                                className="bg-primary/10 text-primary rounded-full px-2.5 py-1 text-xs font-medium"
                            >
                                {name}
                            </span>
                        ))}
                    </div>
                );
            },
        },

    ];

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-foreground text-2xl font-bold tracking-tight">
                        Group Configuration
                    </h1>

                    <p className="text-muted mt-1 text-sm">
                        Configure academic groups for each class and version.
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

            {/* DataTable */}
            <DataTable<IGroupConfiguration>
                data={configurations}
                columns={columns}
                rowKey="id"
                emptyMessage="No group configurations found."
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
            <AddGroupConfiguration
                open={openModal}
                onClose={() => {
                    setOpenModal(false);
                    setSelectedConfiguration(null);
                }}
                onSubmit={handleSave}
                groupItem={selectedConfiguration}
                classes={classOptions}
                versions={versionOptions}
                groups={groupOptions}
            />
        </div>
    );
}