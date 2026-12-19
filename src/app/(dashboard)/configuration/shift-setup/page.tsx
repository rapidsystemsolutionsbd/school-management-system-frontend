"use client";

import { useState } from "react";
import { toast } from "react-toastify";
import { BookOpen } from "lucide-react";

import { Button } from "@/components/common/buttons";
import {
    DataTable,
    type TableColumn,
} from "@/components/common/tables";
import { getApiErrorMessage } from "@/lib/ApiErrorHandle";

import {
    useGetAllShiftsQuery,
    useCreateShiftMutation,
    useUpdateShiftMutation,
    useDeleteShiftMutation,
} from "@/lib/api/shiftApi";

import AddShift from "./AddShift";

import type {
    IShiftSetup,
    IShiftSetupForm,
} from "./shift-setup.types";
import { defaultPagination } from "../year-setup/year-setup.constants";

export default function ShiftSetupPage() {
    const [page, setPage] = useState(defaultPagination.page);
    const [pageSize, setPageSize] = useState(defaultPagination.pageSize);

    const { data: shiftsData } = useGetAllShiftsQuery({
        page,
        pageSize,
    });

    const pagination = {
        ...(shiftsData?.pagination || defaultPagination),

        // Always use current local state
        page,
        pageSize,

        onPageChange: setPage,
        onPageSizeChange: (size: number) => {
            setPageSize(size);
            setPage(1);
        },
    };


    const [createShift, { isLoading: isCreating }] =
        useCreateShiftMutation();

    const [updateShift, { isLoading: isUpdating }] =
        useUpdateShiftMutation();

    const [deleteShift] = useDeleteShiftMutation();

    const [openModal, setOpenModal] = useState(false);

    const [selectedShift, setSelectedShift] =
        useState<IShiftSetup | null>(null);

    const handleCreate = () => {
        setSelectedShift(null);
        setOpenModal(true);
    };

    const handleEdit = (shiftItem: IShiftSetup) => {
        setSelectedShift(shiftItem);
        setOpenModal(true);
    };

    const handleView = (shiftItem: IShiftSetup) => {
        console.log("View shift:", shiftItem);
    };

    const handleDelete = async (shiftItem: IShiftSetup) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${shiftItem.shiftName}"?`
        );

        if (!confirmed) return;

        try {
            await deleteShift(shiftItem.id).unwrap();

            toast.success("Shift deleted successfully.");
        } catch (error) {
            getApiErrorMessage(error);
        }
    };

    const handleSaveShift = async (
        values: IShiftSetupForm,
        id?: string
    ) => {
        const payload = {
            shiftName: values.shiftName.trim(),
            sl: Number(values.sl),
            isActive: values.isActive,
        };

        try {
            if (id) {
                await updateShift({
                    id,
                    body: payload,
                }).unwrap();

                toast.success("Shift updated successfully.");
            } else {
                await createShift(payload).unwrap();

                toast.success("Shift created successfully.");
            }

            setOpenModal(false);
            setSelectedShift(null);
        } catch (error) {
            getApiErrorMessage(error);
        }
    };

    const columns: TableColumn<IShiftSetup>[] = [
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
            key: "shiftName",
            header: "Shift Name",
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
                        Shift Setup
                    </h1>

                    <p className="text-muted mt-1 text-sm">
                        Manage shift names, serial numbers, and status.
                    </p>
                </div>

                <Button
                    type="submit"
                    size="md"
                    onClick={handleCreate}
                >
                    Add Shift
                </Button>
            </div>

            {/* DataTable */}
            <DataTable<IShiftSetup>
                data={shiftsData?.items ?? []}
                columns={columns}
                rowKey="id"
                emptyMessage="No shifts found."
                pagination={pagination}
                actions={{
                    view: handleView,
                    edit: handleEdit,
                    delete: handleDelete,
                }}
            />

            {/* Create / Edit Modal */}
            <AddShift
                open={openModal}
                onClose={() => {
                    setOpenModal(false);
                    setSelectedShift(null);
                }}
                onSubmit={handleSaveShift}
                shiftItem={selectedShift}
                isLoading={isCreating || isUpdating}
            />
        </div>
    );
}