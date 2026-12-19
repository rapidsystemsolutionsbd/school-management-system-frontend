
"use client";

import { useState } from "react";
import { Layers } from "lucide-react";
import { toast } from "react-toastify";

import { Button } from "@/components/common/buttons";
import {
    DataTable,
    type TableColumn,
} from "@/components/common/tables";

import AddSection from "./AddSection";

import type {
    ISectionSetup,
    ISectionSetupForm,
} from "./section-setup.types";

import {
    useGetAllSectionsQuery,
    useCreateSectionMutation,
    useUpdateSectionMutation,
    useDeleteSectionMutation,
} from "@/lib/api/sectionApi";

import { getApiErrorMessage } from "@/lib/ApiErrorHandle";
import { defaultPagination } from "../year-setup/year-setup.constants";

export default function SectionSetupPage() {
    const [page, setPage] = useState(defaultPagination.page);
    const [pageSize, setPageSize] = useState(defaultPagination.pageSize);

    const { data: sectionsData } = useGetAllSectionsQuery({
        page,
        pageSize,
    });

    const pagination = {
        ...(sectionsData?.pagination || defaultPagination),
        page,
        pageSize,

        onPageChange: setPage,
        onPageSizeChange: (size: number) => {
            setPageSize(size);
            setPage(1);
        },
    };



    const [openModal, setOpenModal] = useState(false);

    const [selectedSection, setSelectedSection] =
        useState<ISectionSetup | null>(null);

    const [createSection, { isLoading: isCreating }] = useCreateSectionMutation();
    const [updateSection, { isLoading: isUpdating }] = useUpdateSectionMutation();
    const [deleteSection] = useDeleteSectionMutation();

    // Create
    const handleCreate = () => {
        setSelectedSection(null);
        setOpenModal(true);
    };

    // Edit
    const handleEdit = (sectionItem: ISectionSetup) => {
        setSelectedSection(sectionItem);
        setOpenModal(true);
    };

    // View
    const handleView = (sectionItem: ISectionSetup) => {
        console.log("View Section:", sectionItem);
    };

    // Delete
    const handleDelete = async (sectionItem: ISectionSetup) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${sectionItem.sectionName}"?`
        );

        if (!confirmed) return;

        try {
            await deleteSection(sectionItem.id).unwrap();

            toast.success("Section deleted successfully.");
        } catch (error) {
            getApiErrorMessage(error);
        }
    };

    // Create / Update
    const handleSaveSection = async (
        values: ISectionSetupForm,
        id?: string
    ) => {
        const payload = {
            ...values,
            sectionName: values.sectionName.trim(),
            sl: Number(values.sl),
        };

        try {
            if (id) {
                await updateSection({
                    id,
                    body: payload,
                }).unwrap();
            } else {
                await createSection(payload).unwrap();
            }

            setOpenModal(false);
            setSelectedSection(null);

        } catch (error) {
            getApiErrorMessage(error);
        }
    };

    const columns: TableColumn<ISectionSetup>[] = [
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
                        Section Setup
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

            {/* DataTable */}
            <DataTable<ISectionSetup>
                data={sectionsData?.items ?? []}
                columns={columns}
                rowKey="id"
                emptyMessage="No sections found."
                pagination={pagination}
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
                isLoading={isCreating || isUpdating}
            />
        </div>
    );
}
