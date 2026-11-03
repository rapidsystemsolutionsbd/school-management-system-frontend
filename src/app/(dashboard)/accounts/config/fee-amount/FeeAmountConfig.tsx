
"use client";

import { useState } from "react";
import { ReceiptText } from "lucide-react";

import {
    DataTable,
    type TableColumn,
} from "@/components/common/tables";


import type { IFeeSubHeadConfigSchemaForm } from "./fee-sub-head.schema";
import type { IFeeSubHeadConfigResponse } from "./fee-sub-head.types";
import { IStudentFilter, ReusableFilter } from "@/components/common/filter/ReusableFilter";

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

export default function FeeAmountConfig() {
    const [feeSubHeadConfigs, setFeeSubHeadConfigs] =
        useState<IFeeSubHeadConfigResponse[]>(initialFeeSubHeadConfigs);


    const [selectedFeeSubHeadConfig, setSelectedFeeSubHeadConfig] = useState<IFeeSubHeadConfigResponse | null>(null);

    const [isSearching, setIsSearching] = useState(false);
    const [hasSearched, setHasSearched] = useState(false);
    const [selectedFilters, setSelectedFilters] = useState({
        year: "",
        section: [] as string[],
        months: "",
    });
    const handleSearch = async (values: IStudentFilter) => {
        setIsSearching(true);
        setHasSearched(false);

        try {
            setSelectedFilters({
                year: typeof values.year === "string" ? values.year : "",
                section: Array.isArray(values.section) ? values.section : [],
                months: typeof values.months === "string" ? values.months : "",
            });

            setHasSearched(true);
        } catch (error) {
            console.error("Failed to load students:", error);
            setHasSearched(false);
        } finally {
            setIsSearching(false);
        }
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
        <div className="w-full space-y-5">
            <ReusableFilter
                fields={["year", "section", "months"]}
                multiple={["section"]}
                onSearch={handleSearch}
                isSearching={isSearching}
            />

            {hasSearched && (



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
                        delete: handleDelete,
                    }}
                />
            )}
        </div>
    );
}
