
"use client";

import { useState } from "react";
import { ReceiptText } from "lucide-react";

import { Button } from "@/components/common/buttons";
import {
    DataTable,
    type TableColumn,
} from "@/components/common/tables";

import AddFeeSubHeadConfig from "./AddFeeSubHeadConfig";

import type { IFeeSubHeadConfigSchemaForm } from "./fee-sub-head.schema";
import type { IFeeSubHeadConfigResponse } from "./fee-sub-head.types";

const initialFeeSubHeadConfigs: IFeeSubHeadConfigResponse[] = [
    {
        id: "fee-sub-head-config-001",
        feeHead: "Admission Fees",
        feeSubHead: "Yearly",
    },
    {
        id: "fee-sub-head-config-002",
        feeHead: "Tuition Fees",
        feeSubHead: "January",
    },
    {
        id: "fee-sub-head-config-003",
        feeHead: "Tuition Fees",
        feeSubHead: "February",
    },
    {
        id: "fee-sub-head-config-004",
        feeHead: "Tuition Fees",
        feeSubHead: "March",
    },
    {
        id: "fee-sub-head-config-005",
        feeHead: "Tuition Fees",
        feeSubHead: "April",
    },
    {
        id: "fee-sub-head-config-006",
        feeHead: "Tuition Fees",
        feeSubHead: "May",
    },
    {
        id: "fee-sub-head-config-007",
        feeHead: "Tuition Fees",
        feeSubHead: "June",
    },
    {
        id: "fee-sub-head-config-008",
        feeHead: "Tuition Fees",
        feeSubHead: "July",
    },
    {
        id: "fee-sub-head-config-009",
        feeHead: "Tuition Fees",
        feeSubHead: "August",
    },
    {
        id: "fee-sub-head-config-010",
        feeHead: "Tuition Fees",
        feeSubHead: "September",
    },
    {
        id: "fee-sub-head-config-011",
        feeHead: "Tuition Fees",
        feeSubHead: "October",
    },
    {
        id: "fee-sub-head-config-012",
        feeHead: "Tuition Fees",
        feeSubHead: "November",
    },
    {
        id: "fee-sub-head-config-013",
        feeHead: "Tuition Fees",
        feeSubHead: "December",
    },
    {
        id: "fee-sub-head-config-014",
        feeHead: "Exam Fees",
        feeSubHead: "Half Yearly Exam",
    },
    {
        id: "fee-sub-head-config-015",
        feeHead: "Exam Fees",
        feeSubHead: "Annual Exam",
    },
    {
        id: "fee-sub-head-config-016",
        feeHead: "Exam Fees",
        feeSubHead: "Pre Test Exam",
    },
    {
        id: "fee-sub-head-config-017",
        feeHead: "Exam Fees",
        feeSubHead: "Test Exam",
    },
    {
        id: "fee-sub-head-config-018",
        feeHead: "Registration Fee",
        feeSubHead: "Yearly",
    },
    {
        id: "fee-sub-head-config-019",
        feeHead: "Absent Fine",
        feeSubHead: "Yearly",
    },
];

export default function FeeSubHeadConfig() {
    const [feeSubHeadConfigs, setFeeSubHeadConfigs] =
        useState<IFeeSubHeadConfigResponse[]>(initialFeeSubHeadConfigs);

    const [openModal, setOpenModal] = useState(false);

    const [selectedFeeSubHeadConfig, setSelectedFeeSubHeadConfig] =
        useState<IFeeSubHeadConfigResponse | null>(null);

    const handleCreate = () => {
        setSelectedFeeSubHeadConfig(null);
        setOpenModal(true);
    };

    const handleEdit = (item: IFeeSubHeadConfigResponse) => {
        setSelectedFeeSubHeadConfig(item);
        setOpenModal(true);
    };

    const handleView = (item: IFeeSubHeadConfigResponse) => {
        console.log("View fee sub head config:", item);
    };

    const handleDelete = (item: IFeeSubHeadConfigResponse) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${item.feeSubHead}" from "${item.feeHead}" ? `
        );

        if (!confirmed) return;

        setFeeSubHeadConfigs((previous) =>
            previous.filter((config) => config.id !== item.id)
        );
    };

    const handleSaveFeeSubHeadConfig = (
        values: IFeeSubHeadConfigSchemaForm,
        id?: string
    ) => {
        const payload = {
            feeHead: values.feeHead.trim(),
            feeSubHead: values.feeSubHead.join(", "),
        };

        if (id) {
            // TODO: Replace with RTK Query update mutation.
            setFeeSubHeadConfigs((previous) =>
                previous.map((item) =>
                    item.id === id
                        ? { ...item, ...payload }
                        : item
                )
            );
        } else {
            // TODO: Replace with RTK Query create mutation.
            const newConfig: IFeeSubHeadConfigResponse = {
                id: crypto.randomUUID(),
                ...payload,
            };

            setFeeSubHeadConfigs((previous) => [
                ...previous,
                newConfig,
            ]);
        }

        setOpenModal(false);
        setSelectedFeeSubHeadConfig(null);
    };

    const columns: TableColumn<IFeeSubHeadConfigResponse>[] = [
        {
            key: "feeHead",
            header: "Fee Head Name",
            className: "min-w-[200px]",
            render: (value) => (
                <div className="flex items-center gap-3">
                    <div className="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
                        <ReceiptText className="size-5" />
                    </div>

                    <span className="text-foreground font-semibold">
                        {String(value)}
                    </span>
                </div>
            ),
        },
        {
            key: "feeSubHead",
            header: "Fee Sub Head Name",
            className: "min-w-[220px]",
            render: (value) => (
                <span className="text-foreground font-medium">
                    {String(value)}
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
                        Fee Sub Head Configuration
                    </h1>

                    <p className="text-muted mt-1 text-sm">
                        Configure fee heads and their associated fee sub heads.
                    </p>
                </div>

                <Button
                    type="submit"
                    onClick={handleCreate}
                >
                    Add Fee Sub Head Config
                </Button>
            </div>

            {/* Configuration Table */}
            <DataTable<IFeeSubHeadConfigResponse>
                data={feeSubHeadConfigs}
                columns={columns}
                rowKey="id"
                emptyMessage="No fee sub head configurations found."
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

            {/* Add / Edit Modal */}
            <AddFeeSubHeadConfig
                open={openModal}
                onClose={() => {
                    setOpenModal(false);
                    setSelectedFeeSubHeadConfig(null);
                }}
                onSubmit={handleSaveFeeSubHeadConfig}
                feeSubHeadItem={selectedFeeSubHeadConfig}
            />
        </div>
    );
}
