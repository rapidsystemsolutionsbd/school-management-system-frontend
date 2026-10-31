"use client";

import { useState } from "react";
import { Layers3 } from "lucide-react";

import { Button } from "@/components/common/buttons";
import {
    DataTable,
    type TableColumn,
} from "@/components/common/tables";

import AddGroup from "./AddGroup";

import type {
    IGroupSetup,
    IGroupSetupForm,
} from "./group-setup.types";

const initialGroups: IGroupSetup[] = [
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

export default function GroupSetupPage() {
    const [groups, setGroups] =
        useState<IGroupSetup[]>(initialGroups);

    const [openModal, setOpenModal] = useState(false);

    const [selectedGroup, setSelectedGroup] =
        useState<IGroupSetup | null>(null);

    const handleCreate = () => {
        setSelectedGroup(null);
        setOpenModal(true);
    };

    const handleEdit = (groupItem: IGroupSetup) => {
        setSelectedGroup(groupItem);
        setOpenModal(true);
    };

    const handleView = (groupItem: IGroupSetup) => {
        console.log("View group:", groupItem);
    };

    const handleDelete = (groupItem: IGroupSetup) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${groupItem.groupName}"?`
        );

        if (!confirmed) return;

        setGroups((previous) =>
            previous.filter((item) => item.id !== groupItem.id)
        );
    };

    const handleSaveGroup = (
        values: IGroupSetupForm,
        id?: string
    ) => {
        const payload = {
            ...values,
            sl: Number(values.sl),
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
            const newGroup: IGroupSetup = {
                id: crypto.randomUUID(),
                ...payload,
                createdAt: new Date().toISOString(),
            };

            setGroups((previous) => [...previous, newGroup]);
        }

        setOpenModal(false);
        setSelectedGroup(null);
    };

    const columns: TableColumn<IGroupSetup>[] = [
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
                        Group Setup
                    </h1>

                    <p className="text-muted mt-1 text-sm">
                        Manage academic groups such as Science, Business Studies,                        and Humanities.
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

            {/* DataTable */}
            <DataTable<IGroupSetup>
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
