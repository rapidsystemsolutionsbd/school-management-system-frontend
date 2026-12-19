
"use client";

import { useState } from "react";
import { BookOpen } from "lucide-react";
import { toast } from "react-toastify";

import { Button } from "@/components/common/buttons";
import {
    DataTable,
    type TableColumn,
} from "@/components/common/tables";

import AddClass from "./AddClass";

import type {
    IClassSetup,
    IClassSetupForm,
} from "./class-setup.types";

import {
    useGetAllClassesQuery,
    useCreateClassMutation,
    useUpdateClassMutation,
    useDeleteClassMutation,
} from "@/lib/api/classApi";

import { getApiErrorMessage } from "@/lib/ApiErrorHandle";
import { defaultPagination } from "../year-setup/year-setup.constants";

export default function ClassSetupPage() {
    const [page, setPage] = useState(defaultPagination.page);
    const [pageSize, setPageSize] = useState(defaultPagination.pageSize);

    const { data: classesData } = useGetAllClassesQuery({
        page,
        pageSize,
    });

    const pagination = {
        ...(classesData?.pagination || defaultPagination),

        // Always use current local state
        page,
        pageSize,

        onPageChange: setPage,
        onPageSizeChange: (size: number) => {
            setPageSize(size);
            setPage(1);
        },
    };

    const [openModal, setOpenModal] = useState(false);

    const [selectedClass, setSelectedClass] =
        useState<IClassSetup | null>(null);

    const [createClass] = useCreateClassMutation();
    const [updateClass] = useUpdateClassMutation();
    const [deleteClass] = useDeleteClassMutation();

    // Create
    const handleCreate = () => {
        setSelectedClass(null);
        setOpenModal(true);
    };

    // Edit
    const handleEdit = (classItem: IClassSetup) => {
        setSelectedClass(classItem);
        setOpenModal(true);
    };

    // View
    const handleView = (classItem: IClassSetup) => {
        console.log("View class:", classItem);
    };

    // Delete
    const handleDelete = async (classItem: IClassSetup) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${classItem.className}"?`
        );

        if (!confirmed) return;

        try {
            await deleteClass(classItem.id).unwrap();

            toast.success("Class deleted successfully.");
        } catch (error) {
            getApiErrorMessage(error);
        }
    };

    // Create / Update
    const handleSaveClass = async (
        values: IClassSetupForm,
        id?: string
    ) => {
        const payload = {
            ...values,
            className: values.className.trim(),
            sl: Number(values.sl),
        };

        try {
            if (id) {
                await updateClass({
                    id,
                    body: payload,
                }).unwrap();
            } else {
                await createClass(payload).unwrap();
            }

            setOpenModal(false);
            setSelectedClass(null);

        } catch (error) {
            getApiErrorMessage(error);
        }
    };

    const columns: TableColumn<IClassSetup>[] = [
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
            render: (value) => (
                <div className="flex items-center gap-3">
                    <div className="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
                        <BookOpen className="size-5" />
                    </div>

                    <div className="min-w-0">
                        <p className="text-foreground truncate font-semibold">
                            {String(value)}
                        </p>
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
                        Class Setup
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

            {/* Data Table */}
            <DataTable<IClassSetup>
                data={classesData?.items ?? []}
                columns={columns}
                rowKey="id"
                emptyMessage="No classes found."
                pagination={pagination}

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
