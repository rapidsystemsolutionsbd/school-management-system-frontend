"use client";

import { useMemo, useState } from "react";
import {
    Layers3,
    CheckCircle2,
    CircleX,
} from "lucide-react";

import { Button } from "@/components/common/buttons";
import {
    DataTable,
    type TableColumn,
} from "@/components/common/tables";

import AddGroup from "./AddGroup";

import type {
    IGroupConfiguration,
    IGroupConfigurationForm,
} from "./group-configuration.types";

const initialGroups: IGroupConfiguration[] = [
    {
        id: "group-001",
        groupName: "Science",
        sl: 1,
        isActive: true,
        createdAt: "2026-09-27T12:55:00Z",
    },
    {
        id: "group-002",
        groupName: "Business Studies",
        sl: 2,
        isActive: true,
        createdAt: "2026-09-27T13:00:00Z",
    },
    {
        id: "group-003",
        groupName: "Humanities",
        sl: 3,
        isActive: true,
        createdAt: "2026-09-27T13:05:00Z",
    },
];

export default function GroupConfigurationPage() {
    const [groups, setGroups] =
        useState<IGroupConfiguration[]>(initialGroups);

    const [openModal, setOpenModal] = useState(false);

    const [selectedGroup, setSelectedGroup] =
        useState<IGroupConfiguration | null>(null);

    const activeGroups = useMemo(
        () => groups.filter((item) => item.isActive).length,
        [groups]
    );

    const inactiveGroups = groups.length - activeGroups;

    const handleCreate = () => {
        setSelectedGroup(null);
        setOpenModal(true);
    };

    const handleEdit = (groupItem: IGroupConfiguration) => {
        setSelectedGroup(groupItem);
        setOpenModal(true);
    };

    const handleView = (groupItem: IGroupConfiguration) => {
        console.log("View group:", groupItem);
    };

    const handleDelete = (groupItem: IGroupConfiguration) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${groupItem.groupName}"?`
        );

        if (!confirmed) return;

        setGroups((previous) =>
            previous.filter((item) => item.id !== groupItem.id)
        );
    };

    const handleSaveGroup = (
        values: IGroupConfigurationForm,
        id?: string
    ) => {
        const payload = {
            groupName: values.groupName.trim(),
            sl: Number(values.sl),
            isActive: values.isActive,
        };

        if (id) {
            // TODO: Replace with RTK Query update mutation.
            setGroups((previous) =>
                previous.map((item) =>
                    item.id === id ? { ...item, ...payload } : item
                )
            );
        } else {
            // TODO: Replace with RTK Query create mutation.
            // Production ID and timestamps should come from the backend.
            const newGroup: IGroupConfiguration = {
                id: crypto.randomUUID(),
                ...payload,
                createdAt: new Date().toISOString(),
            };

            setGroups((previous) => [...previous, newGroup]);
        }

        setOpenModal(false);
        setSelectedGroup(null);
    };

    const columns: TableColumn<IGroupConfiguration>[] = [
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
            key: "groupName",
            header: "Group Name",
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
            {/* Page Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-foreground text-2xl font-bold tracking-tight">
                        Group Configuration
                    </h1>

                    <p className="text-muted mt-1 text-sm">
                        Manage academic groups such as Science, Business Studies,
                        and Humanities.
                    </p>
                </div>

                <Button
                    type="submit"
                    size="md"
                    onClick={handleCreate}
                >
                    Add Group
                </Button>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <SummaryCard
                    title="Total Groups"
                    value={groups.length}
                    icon={<Layers3 className="size-5" />}
                    color="primary"
                />

                <SummaryCard
                    title="Active Groups"
                    value={activeGroups}
                    icon={<CheckCircle2 className="size-5" />}
                    color="success"
                />

                <SummaryCard
                    title="Inactive Groups"
                    value={inactiveGroups}
                    icon={<CircleX className="size-5" />}
                    color="danger"
                />
            </div>

            {/* DataTable */}
            <DataTable<IGroupConfiguration>
                data={[...groups].sort((a, b) => a.sl - b.sl)}
                columns={columns}
                rowKey="id"
                emptyMessage="No academic groups found."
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
            <AddGroup
                open={openModal}
                onClose={() => {
                    setOpenModal(false);
                    setSelectedGroup(null);
                }}
                onSubmit={handleSaveGroup}
                groupItem={selectedGroup}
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
    color: "primary" | "success" | "danger";
}) {
    const styles = {
        primary: "bg-primary/10 text-primary",
        success: "bg-success/10 text-success",
        danger: "bg-danger/10 text-danger",
    };

    return (
        <div className="border-border bg-card rounded-xl border p-4">
            <div className="flex items-center gap-3">
                <div
                    className={`${styles[color]} flex size-10 items-center justify-center rounded-lg`}
                >
                    {icon}
                </div>

                <div>
                    <p className="text-muted text-sm">{title}</p>
                    <p className="text-foreground mt-1 text-2xl font-bold">
                        {value}
                    </p>
                </div>
            </div>
        </div>
    );
}