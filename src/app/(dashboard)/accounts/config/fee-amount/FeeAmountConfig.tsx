
"use client";

import { useState } from "react";
import { toast } from "react-toastify";
import { CalendarDays, ReceiptText, } from "lucide-react";
import { IStudentFilter, ReusableFilter, } from "@/components/common/filter/ReusableFilter";
import { getApiErrorMessage } from "@/lib/ApiErrorHandle";
import { useCreateFeeAmountsMutation, useLazyGetAllFeeAmountsQuery, useUpdateFeeAmountMutation } from "@/lib/api/feeAmountApi";
import { IFeeAmountConfig, IFilterFeeAmount } from "./fee-sub-head.types";



export default function FeeAmountConfig() {
    const [selectedFilter, setSelectedFilter] = useState<IStudentFilter | null>(null);

    const [updateFeeAmountConfig, { isLoading: isSaving },] = useUpdateFeeAmountMutation();

    // States
    const [feeSubHeadConfigs, setFeeSubHeadConfigs] = useState<IFeeAmountConfig[]>([]);


    const [hasSearched, setHasSearched] = useState(false);


    const [getFeeAmount, { isFetching }] = useLazyGetAllFeeAmountsQuery();

    const handleSearch = async (values: IStudentFilter) => {
        try {
            const filters = Object.entries({
                classId: values.class,
                yearId: values.year,
                versionId: values.version,
                groupId: values.group,
            })
                .filter(([, value]) => value !== undefined && value !== "")
                .map(([key, value]) => ({
                    key,
                    value: String(value),
                }));

            const response = await getFeeAmount({
                page: 1,
                pageSize: 100,
                filters,
            }).unwrap();
            setFeeSubHeadConfigs(response.items)
            console.log("Generated fee amounts:", response);

            setSelectedFilter(values);
            setHasSearched(true);
        } catch (error) {
            console.error("Failed to fetch fee amounts:", error);
            setHasSearched(false);
        }
    };

    // Update amount and fine
    const handleAmountChange = (
        id: string,
        field: "feeAmount" | "fineAmount",
        value: string
    ) => {
        const amount =
            value === "" ? 0 : Math.max(0, Number(value));

        if (!Number.isFinite(amount)) return;

        setFeeSubHeadConfigs((previous) =>
            previous.map((item) =>
                item.feeSubHead === id
                    ? { ...item, [field]: amount }
                    : item
            )
        );
    };

    // Update dates
    const handleConfigChange = (
        id: string,
        field: "payableDate" | "paymentLastDate",
        value: string
    ) => {
        setFeeSubHeadConfigs((previous) =>
            previous.map((item) =>
                item.feeSubHead === id
                    ? { ...item, [field]: value }
                    : item
            )
        );
    };

    // Save - Always Update
    const handleSave = async () => {
        if (!selectedFilter) {
            toast.error("Please select your filter first.");
            return;
        }

        if (!feeSubHeadConfigs.length) {
            toast.error("No fee sub head configurations found.");
            return;
        }

        // Validate dates
        const invalidDate = feeSubHeadConfigs.some(
            (item) =>
                !item.payableDate ||
                !item.paymentLastDate
        );

        if (invalidDate) {
            toast.error("Please select all payment dates.");
            return;
        }

        // All rows should belong to the same fee head
        const feeHeadId = feeSubHeadConfigs[0].feeHeadId;

        const hasDifferentFeeHead = feeSubHeadConfigs.some(
            (item) => item.feeHeadId !== feeHeadId
        );

        if (hasDifferentFeeHead) {
            toast.error(
                "Please configure one Fee Head at a time."
            );
            return;
        }

        const payload = {
            yearId: selectedFilter.year,
            classId: selectedFilter.class,
            versionId: selectedFilter.version,
            groupId: selectedFilter.group,
            feeHeadId,

            feeSubHeads: feeSubHeadConfigs.map((item) => ({
                feeSubHead: item.feeSubHead,
                feeAmount: item.feeAmount,
                fineAmount: item.fineAmount,
                payableDate: item.payableDate,
                paymentLastDate: item.paymentLastDate,
            })),
        };

        try {
            // await updateFeeAmountConfig(payload).unwrap();

            toast.success(
                "Fee amount configuration updated successfully."
            );
        } catch (error) {
            getApiErrorMessage(error);
        }
    };

    // Input styles
    const inputClass =
        "h-9 w-full min-w-[110px] rounded-md border border-input bg-background px-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-1 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-60";

    return (
        <div className="w-full space-y-5">

            {/* Filter */}
            <ReusableFilter
                fields={["year", "version", "class", "group"]}
                onSearch={handleSearch}
            // isSearching={isFetching}
            />

            {/* Configuration Table */}
            {hasSearched && (
                <div className="w-full overflow-hidden rounded-xl border border-border bg-card">

                    {/* Table Header */}
                    <div className="flex flex-col gap-3 border-b border-border px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                <ReceiptText size={20} />
                            </div>

                            <div>
                                <h3 className="text-base font-semibold text-foreground">
                                    Fee Amount Configuration
                                </h3>

                                <p className="text-xs text-muted">
                                    Manage fee amounts, fines and payment dates.
                                </p>
                            </div>
                        </div>

                        <span className="w-fit rounded-md bg-muted px-3 py-1.5 text-xs font-medium text-muted-foreground">
                            Total: {feeSubHeadConfigs.length}
                        </span>
                    </div>

                    {/* Responsive Table */}
                    <div className="w-full overflow-x-auto">
                        <table className="w-full min-w-237.5 border-collapse text-sm">

                            <thead className="sticky top-0 z-10 bg-muted/50">
                                <tr className="border-b border-border text-left">

                                    <th className="w-14 px-3 py-3 text-center font-semibold text-foreground">
                                        SL
                                    </th>

                                    <th className="min-w-40 px-3 py-3 font-semibold text-foreground">
                                        Fee Head
                                    </th>

                                    <th className="min-w-40 px-3 py-3 font-semibold text-foreground">
                                        Fee Sub Head
                                    </th>

                                    <th className="min-w-35 px-3 py-3 font-semibold text-foreground">
                                        Fee Amount (৳)
                                    </th>

                                    <th className="min-w-35 px-3 py-3 font-semibold text-foreground">
                                        Fine Amount (৳)
                                    </th>

                                    <th className="min-w-40 px-3 py-3 font-semibold text-foreground">
                                        Payable Date
                                    </th>

                                    <th className="min-w-40 px-3 py-3 font-semibold text-foreground">
                                        Payment Last Date
                                    </th>

                                </tr>
                            </thead>

                            <tbody className="divide-y divide-border">

                                {feeSubHeadConfigs.map((item, index) => (
                                    <tr
                                        key={item.feeSubHead}
                                        className="transition-colors hover:bg-muted/30"
                                    >
                                        <td className="px-3 py-3 text-center text-muted">
                                            {index + 1}
                                        </td>

                                        <td className="px-3 py-3">
                                            <span className="font-medium text-foreground">
                                                {item.feeHeadName}
                                            </span>
                                        </td>

                                        <td className="px-3 py-3">
                                            <span className="font-medium text-foreground">
                                                {item.feeSubHeadName}
                                            </span>
                                        </td>

                                        {/* Fee Amount */}
                                        <td className="px-3 py-3">
                                            <input
                                                type="number"
                                                min="0"
                                                step="0.01"
                                                value={item.feeAmount}
                                                onChange={(e) =>
                                                    handleAmountChange(
                                                        item.feeSubHead,
                                                        "feeAmount",
                                                        e.target.value
                                                    )
                                                }
                                                onWheel={(e) =>
                                                    e.currentTarget.blur()
                                                }
                                                className={inputClass}
                                                placeholder="Fee amount"
                                            />
                                        </td>

                                        {/* Fine Amount */}
                                        <td className="px-3 py-3">
                                            <input
                                                type="number"
                                                min="0"
                                                step="0.01"
                                                value={item.fineAmount}
                                                onChange={(e) =>
                                                    handleAmountChange(
                                                        item.feeSubHead,
                                                        "fineAmount",
                                                        e.target.value
                                                    )
                                                }
                                                onWheel={(e) =>
                                                    e.currentTarget.blur()
                                                }
                                                className={inputClass}
                                                placeholder="Fine amount"
                                            />
                                        </td>

                                        {/* Payable Date */}
                                        <td className="px-3 py-3">
                                            <div className="relative">
                                                <CalendarDays
                                                    size={15}
                                                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                                                />

                                                <input
                                                    type="date"
                                                    value={item.payableDate}
                                                    onChange={(e) =>
                                                        handleConfigChange(
                                                            item.feeSubHead,
                                                            "payableDate",
                                                            e.target.value
                                                        )
                                                    }
                                                    className={`${inputClass} pl-9`}
                                                />
                                            </div>
                                        </td>

                                        {/* Payment Last Date */}
                                        <td className="px-3 py-3">
                                            <div className="relative">
                                                <CalendarDays
                                                    size={15}
                                                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                                                />

                                                <input
                                                    type="date"
                                                    min={item.payableDate}
                                                    value={item.paymentLastDate}
                                                    onChange={(e) =>
                                                        handleConfigChange(
                                                            item.feeSubHead,
                                                            "paymentLastDate",
                                                            e.target.value
                                                        )
                                                    }
                                                    className={`${inputClass} pl-9`}
                                                />
                                            </div>
                                        </td>

                                    </tr>
                                ))}

                                {/* Empty State */}
                                {feeSubHeadConfigs.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={7}
                                            className="px-4 py-12 text-center"
                                        >
                                            <div className="flex flex-col items-center gap-2">
                                                <ReceiptText
                                                    size={30}
                                                    className="text-muted"
                                                />

                                                <p className="font-medium text-foreground">
                                                    No fee configurations found
                                                </p>

                                                <p className="text-xs text-muted">
                                                    No fee sub heads are available for this configuration.
                                                </p>
                                            </div>
                                        </td>
                                    </tr>
                                )}

                            </tbody>
                        </table>
                    </div>

                    {/* Footer */}
                    <div className="flex flex-col gap-3 border-t border-border bg-muted/30 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">

                        <div className="text-sm text-muted">
                            Total Configurations:{" "}
                            <span className="font-semibold text-foreground">
                                {feeSubHeadConfigs.length}
                            </span>
                        </div>

                        <button
                            type="button"
                            onClick={handleSave}
                            disabled={
                                isSaving ||
                                feeSubHeadConfigs.length === 0
                            }
                            className="flex w-full items-center justify-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-white transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                        >
                            {isSaving ? (
                                <>
                                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                    Updating...
                                </>
                            ) : (
                                "Update Configuration"
                            )}
                        </button>

                    </div>
                </div>
            )}
        </div>
    );
}
