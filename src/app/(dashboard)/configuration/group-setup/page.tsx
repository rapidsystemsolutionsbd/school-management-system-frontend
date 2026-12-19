"use client";

import { useState } from "react";
import { toast } from "react-toastify";
import { Layers3 } from "lucide-react";

import { Button } from "@/components/common/buttons";
import {
    DataTable,
    type TableColumn,
} from "@/components/common/tables";
import { getApiErrorMessage } from "@/lib/ApiErrorHandle";

import {
    useGetAllGroupsQuery,
    useCreateGroupMutation,
    useUpdateGroupMutation,
    useDeleteGroupMutation,
} from "@/lib/api/groupApi";

import AddGroup from "./AddGroup";

import type {
    IGroupSetup,
    IGroupSetupForm,
} from "./group-setup.types";
import { defaultPagination } from "../year-setup/year-setup.constants";

export default function GroupSetupPage() {
    const [page, setPage] = useState(defaultPagination.page);
    const [pageSize, setPageSize] = useState(defaultPagination.pageSize);

    const { data: groupsData } = useGetAllGroupsQuery({
        page,
        pageSize,
    });

    const pagination = {
        ...(groupsData?.pagination || defaultPagination),

        // Always use current local state
        page,
        pageSize,

        onPageChange: setPage,
        onPageSizeChange: (size: number) => {
            setPageSize(size);
            setPage(1);
        },
    };

    const [createGroup, { isLoading: isCreating }] =
        useCreateGroupMutation();

    const [updateGroup, { isLoading: isUpdating }] =
        useUpdateGroupMutation();

    const [deleteGroup] = useDeleteGroupMutation();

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

    const handleDelete = async (groupItem: IGroupSetup) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${groupItem.groupName}"?`
        );

        if (!confirmed) return;

        try {
            await deleteGroup(groupItem.id).unwrap();

            toast.success("Group deleted successfully.");
        } catch (error) {
            getApiErrorMessage(error);
        }
    };

    const handleSaveGroup = async (
        values: IGroupSetupForm,
        id?: string
    ) => {
        const payload = {
            ...values,
            groupName: values.groupName.trim(),
            sl: Number(values.sl),
        };

        try {
            if (id) {
                await updateGroup({
                    id,
                    body: payload,
                }).unwrap();

                toast.success("Group updated successfully.");
            } else {
                await createGroup(payload).unwrap();

                toast.success("Group created successfully.");
            }

            setOpenModal(false);
            setSelectedGroup(null);
        } catch (error) {
            getApiErrorMessage(error);
        }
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

            {/* DataTable */}
            <DataTable<IGroupSetup>
                data={groupsData?.items ?? []}
                columns={columns}
                rowKey="id"
                emptyMessage="No academic groups found."
                pagination={pagination}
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
                isLoading={isCreating || isUpdating}
            />
        </div>
    );
}