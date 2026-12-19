"use client";

import { useState } from "react";
import { CalendarDays, } from "lucide-react";

import { Button } from "@/components/common/buttons";
import {
    DataTable,
    type TableColumn,
} from "@/components/common/tables";

import AddYear from "./AddYear";

import type {
    IYearSetup,
    IYearSetupForm,
} from "./year-setup.types";
import { useCreateAcademicYearMutation, useDeleteAcademicYearMutation, useGetAllAcademicYearsQuery, useUpdateAcademicYearMutation } from "@/lib/api/academicYearApi";
import { getApiErrorMessage } from "@/lib/ApiErrorHandle";
import { toast } from "react-toastify";
import { defaultPagination } from "./year-setup.constants";



export default function YearSetupPage() {
    const [page, setPage] = useState(defaultPagination.page);
    const [pageSize, setPageSize] = useState(defaultPagination.pageSize);

    const { data: yearsData } = useGetAllAcademicYearsQuery({
        page,
        pageSize,
    });

    const pagination = {
        ...(yearsData?.pagination || defaultPagination),

        // Always use current local state
        page,
        pageSize,

        onPageChange: setPage,
        onPageSizeChange: (size: number) => {
            setPageSize(size);
            setPage(1);
        },
    };
    // const { data: yearsData } = useGetAllAcademicYearsQuery();
    const [openModal, setOpenModal] = useState(false);
    const [createAcademicYear, { isLoading: isCreating }] = useCreateAcademicYearMutation();
    const [updateAcademicYear, { isLoading: isUpdating }] = useUpdateAcademicYearMutation();
    const [deleteAcademicYear, { isLoading: isDeleting }] = useDeleteAcademicYearMutation();
    const [selectedYear, setSelectedYear] = useState<IYearSetup | null>(null);


    const handleCreate = () => {
        setSelectedYear(null);
        setOpenModal(true);
    };

    const handleEdit = (item: IYearSetup) => {
        setSelectedYear(item);
        setOpenModal(true);
    };

    const handleView = (item: IYearSetup) => {
        console.log("View year:", item);
    };

    const handleDelete = async (item: IYearSetup) => {
        console.log("first")
        const confirmed = window.confirm(
            `Are you sure you want to delete academic year "${item.yearName}"?`
        );
        console.log({ confirmed })
        if (!confirmed) return;

        try {
            await deleteAcademicYear(item.id).unwrap();

            toast.success("Academic year deleted successfully.");
        } catch (error) {
            console.log(error)
            getApiErrorMessage(error);
        }
    };



    const handleSaveYear = async (
        values: IYearSetupForm,
        id?: string
    ) => {
        const payload = {
            yearName: values.yearName.trim(),
            sl: String(values.sl),
            isActive: values.isActive,
        };

        try {
            if (id) {
                await updateAcademicYear({
                    id,
                    body: payload,
                }).unwrap();
            } else {
                await createAcademicYear(payload).unwrap();
            }

            setOpenModal(false);
            setSelectedYear(null);

        } catch (error) {
            getApiErrorMessage(error);
        }
    };

    const columns: TableColumn<IYearSetup>[] = [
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
            key: "yearName",
            header: "Academic Year",
            className: "min-w-[220px]",
            render: (value) => (
                <div className="flex items-center gap-3">
                    <div className="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
                        <CalendarDays className="size-5" />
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
                        Year Setup
                    </h1>

                    <p className="text-muted mt-1 text-sm">
                        Manage academic years and their status.
                    </p>
                </div>

                <Button type="submit" size="md" onClick={handleCreate}>
                    Add Year
                </Button>
            </div>

            <DataTable<IYearSetup>
                data={yearsData?.items || []}
                columns={columns}
                rowKey="id"
                emptyMessage="No academic years found."
                pagination={pagination}
            />

            <AddYear
                open={openModal}
                onClose={() => {
                    setOpenModal(false);
                    setSelectedYear(null);
                }}
                onSubmit={handleSaveYear}
                yearItem={selectedYear}
                isLoading={isCreating || isUpdating}
            />
        </div>
    );
}