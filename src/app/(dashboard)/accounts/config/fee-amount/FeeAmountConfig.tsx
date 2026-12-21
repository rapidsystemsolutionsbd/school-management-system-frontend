
"use client";

import { useState } from "react";
import { ReceiptText } from "lucide-react";

import {
    IStudentFilter,
    ReusableFilter,
} from "@/components/common/filter/ReusableFilter";

import type { IFeeSubHeadConfigResponse } from "./fee-sub-head.types";

const initialFeeSubHeadConfigs: IFeeSubHeadConfigResponse[] = [
    {
        id: "fee-sub-head-config-001", feeHead: "Admission Fees", feeSubHead: "Yearly", feeAmount: 1500, fineAmount: 100, payableDate: "2026-01-01",
        paymentLastDate: "2026-01-10",
    },
    {
        id: "fee-sub-head-config-002", feeHead: "Tuition Fees", feeSubHead: "January", feeAmount: 1000, fineAmount: 50, payableDate: "2026-01-01",
        paymentLastDate: "2026-01-10",
    },
    {
        id: "fee-sub-head-config-003", feeHead: "Tuition Fees", feeSubHead: "February", feeAmount: 1000, fineAmount: 50, payableDate: "2026-01-01",
        paymentLastDate: "2026-01-10",
    },
    {
        id: "fee-sub-head-config-004", feeHead: "Tuition Fees", feeSubHead: "March", feeAmount: 1000, fineAmount: 50, payableDate: "2026-01-01",
        paymentLastDate: "2026-01-10",
    },
    {
        id: "fee-sub-head-config-005", feeHead: "Tuition Fees", feeSubHead: "April", feeAmount: 1000, fineAmount: 50, payableDate: "2026-01-01",
        paymentLastDate: "2026-01-10",
    },
    {
        id: "fee-sub-head-config-006", feeHead: "Tuition Fees", feeSubHead: "May", feeAmount: 1000, fineAmount: 50, payableDate: "2026-01-01",
        paymentLastDate: "2026-01-10",
    },
    {
        id: "fee-sub-head-config-007", feeHead: "Tuition Fees", feeSubHead: "June", feeAmount: 1000, fineAmount: 50, payableDate: "2026-01-01",
        paymentLastDate: "2026-01-10",
    },
    {
        id: "fee-sub-head-config-008", feeHead: "Tuition Fees", feeSubHead: "July", feeAmount: 1000, fineAmount: 50, payableDate: "2026-01-01",
        paymentLastDate: "2026-01-10",
    },
    {
        id: "fee-sub-head-config-009", feeHead: "Tuition Fees", feeSubHead: "August", feeAmount: 1000, fineAmount: 50, payableDate: "2026-01-01",
        paymentLastDate: "2026-01-10",
    },
    {
        id: "fee-sub-head-config-010", feeHead: "Tuition Fees", feeSubHead: "September", feeAmount: 1000, fineAmount: 50, payableDate: "2026-01-01",
        paymentLastDate: "2026-01-10",
    },
    {
        id: "fee-sub-head-config-011", feeHead: "Tuition Fees", feeSubHead: "October", feeAmount: 1000, fineAmount: 50, payableDate: "2026-01-01",
        paymentLastDate: "2026-01-10",
    },
    {
        id: "fee-sub-head-config-012", feeHead: "Tuition Fees", feeSubHead: "November", feeAmount: 1000, fineAmount: 50, payableDate: "2026-01-01",
        paymentLastDate: "2026-01-10",
    },
    {
        id: "fee-sub-head-config-013", feeHead: "Tuition Fees", feeSubHead: "December", feeAmount: 1000, fineAmount: 50, payableDate: "2026-01-01",
        paymentLastDate: "2026-01-10",
    },
    {
        id: "fee-sub-head-config-014", feeHead: "Exam Fees", feeSubHead: "Half Yearly Exam", feeAmount: 500, fineAmount: 50, payableDate: "2026-01-01",
        paymentLastDate: "2026-01-10",
    },
    {
        id: "fee-sub-head-config-015", feeHead: "Exam Fees", feeSubHead: "Annual Exam", feeAmount: 800, fineAmount: 100, payableDate: "2026-01-01",
        paymentLastDate: "2026-01-10",
    },
    {
        id: "fee-sub-head-config-016", feeHead: "Exam Fees", feeSubHead: "Pre Test Exam", feeAmount: 500, fineAmount: 50, payableDate: "2026-01-01",
        paymentLastDate: "2026-01-10",
    },
    {
        id: "fee-sub-head-config-017", feeHead: "Exam Fees", feeSubHead: "Test Exam", feeAmount: 500, fineAmount: 50, payableDate: "2026-01-01",
        paymentLastDate: "2026-01-10",
    },
    {
        id: "fee-sub-head-config-018", feeHead: "Registration Fee", feeSubHead: "Yearly", feeAmount: 300, fineAmount: 50, payableDate: "2026-01-01",
        paymentLastDate: "2026-01-10",
    },
    {
        id: "fee-sub-head-config-019", feeHead: "Absent Fine", feeSubHead: "Yearly", feeAmount: 0, fineAmount: 100, payableDate: "2026-01-01",
        paymentLastDate: "2026-01-10",
    },
];


export default function FeeAmountConfig() {
    const [feeSubHeadConfigs, setFeeSubHeadConfigs] =
        useState<IFeeSubHeadConfigResponse[]>(initialFeeSubHeadConfigs);

    const [isSearching, setIsSearching] = useState(false);
    const [hasSearched, setHasSearched] = useState(false);

    const [isSaving, setIsSaving] = useState(false);
    const handleConfigChange = (
        id: string,
        field: "payableDate" | "paymentLastDate",
        value: string
    ) => {
        setFeeSubHeadConfigs((previous) =>
            previous.map((item) =>
                item.id === id
                    ? { ...item, [field]: value }
                    : item
            )
        );
    };

    const handleSearch = async (_values: IStudentFilter) => {
        setIsSearching(true);
        setHasSearched(false);

        try {
            // TODO: Replace with RTK Query search.
            setHasSearched(true);
        } catch (error) {
            console.error("Failed to load fee configurations:", error);
        } finally {
            setIsSearching(false);
        }
    };

    const handleAmountChange = (
        id: string,
        field: "feeAmount" | "fineAmount",
        value: string
    ) => {
        const amount = value === "" ? 0 : Math.max(0, Number(value));

        setFeeSubHeadConfigs((previous) =>
            previous.map((item) =>
                item.id === id
                    ? { ...item, [field]: amount }
                    : item
            )
        );
    };

    const handleSave = async () => {
        setIsSaving(true);

        try {
            const payload = feeSubHeadConfigs.map((item) => ({
                id: item.id,
                feeAmount: item.feeAmount,
                fineAmount: item.fineAmount,
                payableDate: item.payableDate,
                paymentLastDate: item.paymentLastDate,
            }));

            console.log("Fee Amount Configuration Payload:", payload);

            // TODO: Replace with RTK Query mutation.
        } catch (error) {
            console.error("Failed to save fee amounts:", error);
        } finally {
            setIsSaving(false);
        }
    };

    const inputClass =
        "h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-1 focus:ring-primary/20";

    return (
        <div className="w-full space-y-5">
            <ReusableFilter
                fields={["year", "version", "class", "group"]}
                onSearch={handleSearch}
                isSearching={isSearching}
            />

            {hasSearched && (
                <div className="space-y-4">
                    <div className="overflow-hidden rounded-xl border border-border bg-card">
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[1400px] border-collapse text-sm">
                                <thead className="bg-muted/50">
                                    <tr className="border-b border-border text-left">
                                        <th className="w-16 px-4 py-3 text-center font-semibold">
                                            SL
                                        </th>

                                        <th className="min-w-[220px] px-4 py-3 font-semibold">
                                            Fee Head Name
                                        </th>

                                        <th className="min-w-[220px] px-4 py-3 font-semibold">
                                            Fee Sub Head Name
                                        </th>

                                        <th className="min-w-[180px] px-4 py-3 font-semibold">
                                            Fee Amount (৳)
                                        </th>

                                        <th className="min-w-[180px] px-4 py-3 font-semibold">
                                            Fine Amount (৳)
                                        </th>
                                        <th className="min-w-[200px] px-4 py-3 font-semibold">
                                            Payable Date
                                        </th>

                                        <th className="min-w-[180px] px-4 py-3 font-semibold">
                                            Payment Last Date
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-border">
                                    {feeSubHeadConfigs.map((item, index) => (
                                        <tr
                                            key={item.id}
                                            className="transition-colors hover:bg-muted/30"
                                        >
                                            <td className="px-4 py-3 text-center text-muted">
                                                {index + 1}
                                            </td>

                                            <td className="px-4 py-3">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                                        <ReceiptText className="size-4" />
                                                    </div>

                                                    <span className="font-semibold text-foreground">
                                                        {item.feeHead}
                                                    </span>
                                                </div>
                                            </td>

                                            <td className="px-4 py-3">
                                                <span className="font-medium text-foreground">
                                                    {item.feeSubHead}
                                                </span>
                                            </td>

                                            <td className="px-4 py-3">
                                                <input
                                                    type="number"
                                                    min="0"
                                                    step="0.01"
                                                    value={item.feeAmount}
                                                    onChange={(e) =>
                                                        handleAmountChange(
                                                            item.id,
                                                            "feeAmount",
                                                            e.target.value
                                                        )
                                                    }
                                                    onWheel={(e) => e.currentTarget.blur()}
                                                    className={inputClass}
                                                    placeholder="Enter fee amount"
                                                />
                                            </td>

                                            <td className="px-4 py-3">
                                                <input
                                                    type="number"
                                                    min="0"
                                                    step="0.01"
                                                    value={item.fineAmount}
                                                    onChange={(e) =>
                                                        handleAmountChange(
                                                            item.id,
                                                            "fineAmount",
                                                            e.target.value
                                                        )
                                                    }
                                                    onWheel={(e) => e.currentTarget.blur()}
                                                    className={inputClass}
                                                    placeholder="Enter fine amount"
                                                />
                                            </td>
                                            <td className="px-4 py-3">
                                                <input
                                                    type="date"
                                                    value={item.payableDate}
                                                    onChange={(e) =>
                                                        handleConfigChange(
                                                            item.id,
                                                            "paymentLastDate",
                                                            e.target.value
                                                        )
                                                    }
                                                    className={inputClass}
                                                />
                                            </td>
                                            <td className="px-4 py-3">
                                                <input
                                                    type="date"
                                                    value={item.paymentLastDate}
                                                    onChange={(e) =>
                                                        handleConfigChange(
                                                            item.id,
                                                            "paymentLastDate",
                                                            e.target.value
                                                        )
                                                    }
                                                    className={inputClass}
                                                />
                                            </td>
                                        </tr>
                                    ))}

                                    {feeSubHeadConfigs.length === 0 && (
                                        <tr>
                                            <td
                                                colSpan={7}
                                                className="px-4 py-10 text-center text-muted"
                                            >
                                                No fee configurations found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        <div className="flex flex-col gap-3 border-t border-border bg-muted/30 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                            <p className="text-sm text-muted">
                                Total Configurations: {feeSubHeadConfigs.length}
                            </p>

                            <button
                                type="button"
                                onClick={handleSave}
                                disabled={isSaving || feeSubHeadConfigs.length === 0}
                                className="rounded-md bg-primary px-5 py-2 text-sm font-medium text-white transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {isSaving ? "Saving..." : "Save Configuration"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
