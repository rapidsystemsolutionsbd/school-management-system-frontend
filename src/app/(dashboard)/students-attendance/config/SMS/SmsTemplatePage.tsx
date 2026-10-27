"use client";

import { useMemo, useState } from "react";
import {
    MessageSquareText,
    PlusCircle,
    UserCheck,
    UserX,
} from "lucide-react";

import { Button } from "@/components/common/buttons";
import {
    DataTable,
    type TableColumn,
} from "@/components/common/tables";
import AddSmsTemplate from "./AddSmsTemplate";
import { ISmsTemplate, ISmsTemplateForm } from "./smsTemplate.types";

export default function SmsTemplatePage() {
    const [templates, setTemplates] = useState<ISmsTemplate[]>([]);
    const [openModal, setOpenModal] = useState(false);
    const [selectedTemplate, setSelectedTemplate] =
        useState<ISmsTemplate | null>(null);

    const absentCount = useMemo(
        () => templates.filter((item) => item.type === "absent").length,
        [templates]
    );

    const presentCount = useMemo(
        () => templates.filter((item) => item.type === "present").length,
        [templates]
    );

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

    const handleSubmit = (values: ISmsTemplateForm) => {
        if (selectedTemplate) {
            setTemplates((previous) =>
                previous.map((item) =>
                    item.id === selectedTemplate.id
                        ? { ...item, ...values }
                        : item
                )
            );
        } else {
            const newTemplate: ISmsTemplate = {
                ...values,
                id: crypto.randomUUID(),
                createdAt: new Date().toISOString(),
            };

            setTemplates((previous) => [...previous, newTemplate]);
        }

        handleClose();
    };

    const handleDelete = (item: ISmsTemplate) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${item.title}"?`
        );

        if (!confirmed) return;

        setTemplates((previous) =>
            previous.filter((template) => template.id !== item.id)
        );
    };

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
                    className="max-w-[420px] truncate text-sm text-muted"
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

                <Button type="submit" size="md" onClick={handleCreate}>
                    <PlusCircle className="mr-2 size-4" />
                    Add SMS Template
                </Button>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <SummaryCard
                    title="Total Templates"
                    value={templates.length}
                    icon={<MessageSquareText className="size-5" />}
                    color="primary"
                />

                <SummaryCard
                    title="Absent Templates"
                    value={absentCount}
                    icon={<UserX className="size-5" />}
                    color="danger"
                />

                <SummaryCard
                    title="Present Templates"
                    value={presentCount}
                    icon={<UserCheck className="size-5" />}
                    color="success"
                />
            </div>

            {/* Templates Table */}
            <DataTable<ISmsTemplate>
                data={templates}
                columns={columns}
                rowKey="id"
                emptyMessage="No SMS templates found. Click Add SMS Template to create one."
                pagination={{
                    mode: "client",
                    pageSize: 10,
                }}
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
                onSubmit={handleSubmit}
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
    color: "primary" | "danger" | "success";
}) {
    const styles = {
        primary: "bg-primary/10 text-primary",
        danger: "bg-danger/10 text-danger",
        success: "bg-success/10 text-success",
    };

    return (
        <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-3">
                <div
                    className={`${styles[color]} flex size-10 items-center justify-center rounded-lg`}
                >
                    {icon}
                </div>

                <div>
                    <p className="text-sm text-muted">{title}</p>
                    <p className="mt-1 text-2xl font-bold text-foreground">
                        {value}
                    </p>
                </div>
            </div>
        </div>
    );
}