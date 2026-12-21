
"use client";

import { useState } from "react";
import {
    MessageSquareText,
    PlusCircle,
} from "lucide-react";
import { toast } from "react-toastify";

import { Button } from "@/components/common/buttons";
import {
    DataTable,
    type TableColumn,
} from "@/components/common/tables";

import AddSmsTemplate from "./AddSmsTemplate";
import type {
    ISmsTemplate,
    ISmsTemplateForm,
} from "./smsTemplate.types";

// import {
//     useGetAllSmsTemplatesQuery,
//     useCreateSmsTemplateMutation,
//     useUpdateSmsTemplateMutation,
//     useDeleteSmsTemplateMutation,
// } from "@/lib/api/smsTemplateApi";

import { getApiErrorMessage } from "@/lib/ApiErrorHandle";
import { defaultPagination } from "@/app/(dashboard)/configuration/year-setup/year-setup.constants";
import { useCreateSmsTemplateMutation, useDeleteSmsTemplateMutation, useGetAllSmsTemplatesQuery, useUpdateSmsTemplateMutation } from "@/lib/api/smsTemplateApi";

export default function SmsTemplatePage() {
    const [page, setPage] = useState(defaultPagination.page);
    const [pageSize, setPageSize] = useState(defaultPagination.pageSize);

    const [openModal, setOpenModal] = useState(false);
    const [selectedTemplate, setSelectedTemplate] =
        useState<ISmsTemplate | null>(null);

    // Queries
    const { data: templatesData } = useGetAllSmsTemplatesQuery({
        page,
        pageSize,
    });

    // Mutations
    const [createSmsTemplate, { isLoading: isCreating }] =
        useCreateSmsTemplateMutation();

    const [updateSmsTemplate, { isLoading: isUpdating }] =
        useUpdateSmsTemplateMutation();

    const [deleteSmsTemplate, { isLoading: isDeleting }] =
        useDeleteSmsTemplateMutation();


    // Pagination
    const pagination = {
        ...(templatesData?.pagination || defaultPagination),
        page,
        pageSize,
        onPageChange: setPage,
        onPageSizeChange: (size: number) => {
            setPageSize(size);
            setPage(1);
        },
    };



    // Modal handlers
    const handleCreate = () => {
        setSelectedTemplate(null);
        setOpenModal(true);
    };

    const handleEdit = (item: ISmsTemplate) => {
        setSelectedTemplate(item);
        setOpenModal(true);
    };

    const handleClose = () => {
        setOpenModal(false);
        setSelectedTemplate(null);
    };

    // Create / Update
    const handleSaveTemplate = async (
        values: ISmsTemplateForm,
        id?: string
    ) => {
        const payload = {
            title: values.title.trim(),
            type: values.type,
            body: values.body.trim(),
        };

        try {
            if (id) {
                await updateSmsTemplate({
                    id,
                    body: payload,
                }).unwrap();

                toast.success("SMS template updated successfully.");
            } else {
                await createSmsTemplate(payload).unwrap();

                toast.success("SMS template created successfully.");
            }

            handleClose();
        } catch (error) {
            getApiErrorMessage(error);
        }
    };

    // Delete
    const handleDelete = async (item: ISmsTemplate) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${item.title}"?`
        );

        if (!confirmed) return;

        try {
            await deleteSmsTemplate(item.id).unwrap();

            toast.success("SMS template deleted successfully.");
        } catch (error) {
            getApiErrorMessage(error);
        }
    };

    // Table columns
    const columns: TableColumn<ISmsTemplate>[] = [
        {
            key: "title",
            header: "Template Title",
            render: (value) => (
                <div className="flex items-center gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <MessageSquareText className="size-5" />
                    </div>

                    <span className="font-medium text-foreground">
                        {String(value)}
                    </span>
                </div>
            ),
        },
        {
            key: "type",
            header: "Type",
            render: (value) => {
                const type = String(value);

                return (
                    <span
                        className={
                            type === "absent"
                                ? "inline-flex rounded-full bg-danger/10 px-3 py-1 text-xs font-medium capitalize text-danger"
                                : "inline-flex rounded-full bg-success/10 px-3 py-1 text-xs font-medium capitalize text-success"
                        }
                    >
                        {type}
                    </span>
                );
            },
        },
        {
            key: "body",
            header: "Template Body",
            className: "min-w-[280px] max-w-[420px]",
            render: (value) => (
                <p
                    className="max-w-105 truncate text-sm text-muted"
                    title={String(value)}
                >
                    {String(value)}
                </p>
            ),
        },
    ];

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-foreground">
                        SMS Templates
                    </h1>

                    <p className="mt-1 text-sm text-muted">
                        Create and manage SMS templates for student attendance.
                    </p>
                </div>

                <Button
                    type="submit"
                    onClick={handleCreate}
                >
                    <PlusCircle className="mr-2 size-4" />
                    Add SMS Template
                </Button>
            </div>



            {/* Templates Table */}
            <DataTable<ISmsTemplate>
                data={templatesData?.items || []}
                columns={columns}
                rowKey="id"
                emptyMessage="No SMS templates found. Click Add SMS Template to create one."
                pagination={pagination}
                actions={{
                    edit: handleEdit,
                    delete: handleDelete,
                }}
            />

            {/* Add / Edit Modal */}
            <AddSmsTemplate
                open={openModal}
                initialData={selectedTemplate}
                onClose={handleClose}
                onSubmit={handleSaveTemplate}
                isLoading={isCreating || isUpdating || isDeleting}
            />
        </div>
    );
}
