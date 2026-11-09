
"use client";

import * as React from "react";
import {
    FormProvider,
    useForm,
} from "react-hook-form";

import {
    UserRound,
    Wallet,
    CalendarDays,
    Receipt,
    Banknote,
    CheckCircle2,
} from "lucide-react";

import { Button } from "@/components/common/buttons";
import {
    FormField,
    FormSelect,
} from "@/components/form";

/* =========================
   Types
========================= */

interface IFeeCollectionForm {
    paidBy: string;
    paymentDate: string;
    note: string;
}

interface IFeeItem {
    id: string;
    feeHead: string;
    feeSubHead: string;
    actualAmount: number;
    fineAmount: number;
    waiver: number;
}

interface IFeeRow extends IFeeItem {
    selected: boolean;
    payNow: string;
}

/* =========================
   Demo Student
========================= */

const student = {
    studentId: "256002",
    studentName: "SHAHRIYAR YEASIN PAVEL",
    fatherName: "SHAH ALAM",
    motherName: "PARVIN AKTER",
    category: "General",
    mobile: "01814416195",
    previousYearDue: 0,
};

/* =========================
   Demo Fee Data
========================= */

const initialFees: IFeeItem[] = [
    {
        id: "1",
        feeHead: "Admission Fees",
        feeSubHead: "Yearly",
        actualAmount: 1500,
        fineAmount: 100,
        waiver: 0,
    },
    {
        id: "2",
        feeHead: "Tuition Fees",
        feeSubHead: "January",
        actualAmount: 1000,
        fineAmount: 50,
        waiver: 0,
    },
    {
        id: "3",
        feeHead: "Tuition Fees",
        feeSubHead: "February",
        actualAmount: 1000,
        fineAmount: 0,
        waiver: 100,
    },
    {
        id: "4",
        feeHead: "Examination Fees",
        feeSubHead: "Annual Examination",
        actualAmount: 800,
        fineAmount: 0,
        waiver: 0,
    },
    {
        id: "5",
        feeHead: "Session Fees",
        feeSubHead: "Session 2026",
        actualAmount: 1200,
        fineAmount: 0,
        waiver: 0,
    },
];

/* =========================
   Options
========================= */

const paidByOptions = [
    { name: "Cash", id: "cash" },
    { name: "Bank", id: "bank" },
    { name: "Mobile Banking", id: "mobile-banking" },
    { name: "Online Payment", id: "online" },
];

/* =========================
   Helpers
========================= */

const formatAmount = (amount: number) =>
    `৳ ${amount.toLocaleString("en-IN")}`;

const getPayableAmount = (fee: IFeeItem) =>
    fee.actualAmount + fee.fineAmount - fee.waiver;

/* =========================
   Component
========================= */

export function FeeCollection() {
    const [fees, setFees] = React.useState<IFeeRow[]>(
        initialFees.map((fee) => ({
            ...fee,
            selected: false,
            payNow: "0",
        }))
    );

    const [isCollecting, setIsCollecting] = React.useState(false);

    const form = useForm<IFeeCollectionForm>({
        defaultValues: {
            paidBy: "cash",
            paymentDate: new Date().toISOString().slice(0, 10),
            note: "",
        },
    });

    /* =========================
       Calculations
    ========================= */

    const selectedFees = fees.filter((fee) => fee.selected);

    const totalActual = selectedFees.reduce(
        (sum, fee) => sum + fee.actualAmount,
        0
    );

    const totalFine = selectedFees.reduce(
        (sum, fee) => sum + fee.fineAmount,
        0
    );

    const totalWaiver = selectedFees.reduce(
        (sum, fee) => sum + fee.waiver,
        0
    );

    const totalPayable = selectedFees.reduce(
        (sum, fee) => sum + getPayableAmount(fee),
        0
    );

    const totalPayNow = selectedFees.reduce(
        (sum, fee) => sum + Number(fee.payNow || 0),
        0
    );

    const totalDue = totalPayable - totalPayNow;

    /* =========================
       Select / Unselect
    ========================= */

    const toggleFee = (id: string) => {
        setFees((prev) =>
            prev.map((fee) => {
                if (fee.id !== id) return fee;

                const selected = !fee.selected;

                return {
                    ...fee,
                    selected,
                    payNow: selected
                        ? String(getPayableAmount(fee))
                        : "0",
                };
            })
        );
    };

    const toggleAllFees = () => {
        const shouldSelect = !fees.every((fee) => fee.selected);

        setFees((prev) =>
            prev.map((fee) => ({
                ...fee,
                selected: shouldSelect,
                payNow: shouldSelect
                    ? String(getPayableAmount(fee))
                    : "0",
            }))
        );
    };

    /* =========================
       Pay Now Input
    ========================= */

    const handlePayNowChange = (
        id: string,
        value: string
    ) => {
        // Allow digits only. No decimal point or negative value.
        const numericValue = value.replace(/\D/g, "");

        setFees((prev) =>
            prev.map((fee) => {
                if (fee.id !== id) return fee;

                const payable = getPayableAmount(fee);
                const amount = Math.min(
                    Number(numericValue || 0),
                    payable
                );

                return {
                    ...fee,
                    payNow: numericValue === ""
                        ? ""
                        : String(amount),
                };
            })
        );
    };

    /* =========================
       Collect Payment
    ========================= */

    const handleCollect = async (values: IFeeCollectionForm) => {
        if (!selectedFees.length || totalPayNow <= 0) return;

        const payload = {
            studentId: student.studentId,
            paidBy: values.paidBy,
            paymentDate: values.paymentDate,
            note: values.note,
            totalActual,
            totalFine,
            totalWaiver,
            totalPayable,
            totalPaid: totalPayNow,
            totalDue,
            fees: selectedFees.map((fee) => ({
                feeId: fee.id,
                feeHead: fee.feeHead,
                feeSubHead: fee.feeSubHead,
                actualAmount: fee.actualAmount,
                fineAmount: fee.fineAmount,
                waiver: fee.waiver,
                payableAmount: getPayableAmount(fee),
                payNow: Number(fee.payNow || 0),
                due: getPayableAmount(fee) - Number(fee.payNow || 0),
            })),
        };

        try {
            setIsCollecting(true);

            console.log("Fee Collection Payload:", payload);

            // TODO: Call fee collection API here.

        } catch (error) {
            console.error("Fee collection failed:", error);
        } finally {
            setIsCollecting(false);
        }
    };

    const allSelected = fees.length > 0 &&
        fees.every((fee) => fee.selected);

    return (
        <div className="space-y-6">

            {/* =========================
                Student Information
            ========================= */}

            <section className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">

                <div className="flex items-center gap-2 border-b border-border bg-muted/30 px-5 py-4">
                    <UserRound className="size-5 text-primary" />
                    <h2 className="font-semibold text-foreground">
                        Student Information
                    </h2>
                </div>

                <div className="flex flex-col gap-5 p-5 md:flex-row md:items-center">

                    {/* Student Image */}

                    <div className="flex shrink-0 justify-center md:justify-start">
                        <div className="flex size-28 items-center justify-center overflow-hidden rounded-xl border border-border bg-muted">
                            <UserRound className="size-16 text-muted-foreground" />
                        </div>
                    </div>

                    {/* Student Details */}

                    <div className="grid flex-1 grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">

                        <StudentInfo
                            label="Student ID"
                            value={student.studentId}
                            highlight
                        />

                        <StudentInfo
                            label="Student Name"
                            value={student.studentName}
                        />

                        <StudentInfo
                            label="Father Name"
                            value={student.fatherName}
                        />

                        <StudentInfo
                            label="Mother Name"
                            value={student.motherName}
                        />

                        <StudentInfo
                            label="Category"
                            value={student.category}
                        />

                        <StudentInfo
                            label="Mobile"
                            value={student.mobile}
                        />

                    </div>

                    {/* Previous Due */}

                    <div className="shrink-0 rounded-xl border border-border bg-muted/30 p-4 text-center md:min-w-36">
                        <p className="text-xs font-medium text-muted-foreground">
                            Previous Year Due
                        </p>
                        <p className="mt-2 text-xl font-bold tabular-nums text-foreground">
                            {formatAmount(student.previousYearDue)}
                        </p>
                    </div>
                </div>
            </section>

            {/* =========================
                Fee Collection Table
            ========================= */}

            <section className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">

                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
                    <div className="flex items-center gap-2">
                        <Receipt className="size-5 text-primary" />
                        <h2 className="font-semibold text-foreground">
                            Fee Details
                        </h2>
                    </div>

                    <span className="rounded-md bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
                        {selectedFees.length} / {fees.length} Selected
                    </span>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[1150px] text-left text-sm">

                        <thead className="bg-muted/50 text-xs font-semibold uppercase text-muted-foreground">
                            <tr>
                                <th className="w-12 px-4 py-4">
                                    <input
                                        type="checkbox"
                                        checked={allSelected}
                                        onChange={toggleAllFees}
                                        className="size-4 cursor-pointer accent-primary"
                                        aria-label="Select all fees"
                                    />
                                </th>
                                <th className="px-4 py-4">Fee Head</th>
                                <th className="px-4 py-4">Fee Sub Head</th>
                                <th className="px-4 py-4 text-right">Actual Amount</th>
                                <th className="px-4 py-4 text-right">Fine</th>
                                <th className="px-4 py-4 text-right">Waiver</th>
                                <th className="px-4 py-4 text-right">Payable</th>
                                <th className="w-36 px-4 py-4">Pay Now</th>
                                <th className="px-4 py-4 text-right">Due</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-border">

                            {fees.map((fee) => {
                                const payable = getPayableAmount(fee);
                                const payNow = Number(fee.payNow || 0);
                                const due = payable - payNow;

                                return (
                                    <tr
                                        key={fee.id}
                                        onClick={() => toggleFee(fee.id)}
                                        className={`cursor-pointer transition-colors ${fee.selected
                                            ? "bg-primary/5"
                                            : "hover:bg-muted/40"
                                            }`}
                                    >
                                        <td className="px-4 py-4">
                                            <input
                                                type="checkbox"
                                                checked={fee.selected}
                                                onChange={() => toggleFee(fee.id)}
                                                onClick={(e) => e.stopPropagation()}
                                                className="size-4 cursor-pointer accent-primary"
                                                aria-label={`Select ${fee.feeSubHead}`}
                                            />
                                        </td>

                                        <td className="px-4 py-4 font-medium text-foreground">
                                            {fee.feeHead}
                                        </td>

                                        <td className="px-4 py-4 text-muted-foreground">
                                            {fee.feeSubHead}
                                        </td>

                                        <td className="px-4 py-4 text-right tabular-nums">
                                            {formatAmount(fee.actualAmount)}
                                        </td>

                                        <td className="px-4 py-4 text-right tabular-nums">
                                            {formatAmount(fee.fineAmount)}
                                        </td>

                                        <td className="px-4 py-4 text-right tabular-nums text-success">
                                            {formatAmount(fee.waiver)}
                                        </td>

                                        <td className="px-4 py-4 text-right font-semibold tabular-nums text-foreground">
                                            {formatAmount(payable)}
                                        </td>

                                        <td
                                            className="px-4 py-4"
                                            onClick={(e) => e.stopPropagation()}
                                        >
                                            <input
                                                type="text"
                                                inputMode="numeric"
                                                value={fee.payNow}
                                                disabled={!fee.selected}
                                                onChange={(e) =>
                                                    handlePayNowChange(
                                                        fee.id,
                                                        e.target.value
                                                    )
                                                }
                                                className="h-9 w-28 rounded-md border border-input bg-background px-3 text-right text-sm font-medium text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/20 disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-60"
                                                placeholder="0"
                                            />
                                        </td>

                                        <td className={`px-4 py-4 text-right font-semibold tabular-nums ${due > 0
                                            ? "text-destructive"
                                            : "text-success"
                                            }`}>
                                            {formatAmount(due)}
                                        </td>
                                    </tr>
                                );
                            })}

                        </tbody>
                    </table>
                </div>

                {/* Table Summary */}

                <div className="grid grid-cols-2 gap-4 border-t border-border bg-muted/20 p-5 sm:grid-cols-4">

                    <SummaryItem
                        label="Total Actual"
                        value={formatAmount(totalActual)}
                    />

                    <SummaryItem
                        label="Total Fine"
                        value={formatAmount(totalFine)}
                    />

                    <SummaryItem
                        label="Total Waiver"
                        value={formatAmount(totalWaiver)}
                        valueClass="text-success"
                    />

                    <SummaryItem
                        label="Total Payable"
                        value={formatAmount(totalPayable)}
                    />

                </div>
            </section>

            {/* =========================
                Payment Information
            ========================= */}

            <FormProvider {...form}>
                <form
                    onSubmit={form.handleSubmit(handleCollect)}
                    className="space-y-5"
                >
                    <section className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">

                        <div className="flex items-center gap-2 border-b border-border bg-muted/30 px-5 py-4">
                            <Wallet className="size-5 text-primary" />
                            <h2 className="font-semibold text-foreground">
                                Payment Information
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-2 lg:grid-cols-3">

                            <FormSelect<IFeeCollectionForm>
                                name="paidBy"
                                label="Paid By"
                                placeholder="Select Payment Method"
                                required
                                options={paidByOptions}
                            />

                            <FormField<IFeeCollectionForm>
                                name="paymentDate"
                                label="Payment Date"
                                type="date"
                                required
                            />

                            <FormField<IFeeCollectionForm>
                                name="note"
                                label="Note (Optional)"
                                placeholder="Enter payment note"
                            />

                        </div>
                    </section>

                    {/* =========================
                        Final Collection Summary
                    ========================= */}

                    <section className="rounded-xl border border-border bg-card p-5 shadow-sm">

                        <div className="mb-5 flex items-center gap-2">
                            <Banknote className="size-5 text-primary" />
                            <h2 className="font-semibold text-foreground">
                                Collection Summary
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

                            <div className="rounded-lg border border-border bg-muted/20 p-4">
                                <p className="text-sm text-muted-foreground">
                                    Total Payable
                                </p>
                                <p className="mt-2 text-xl font-bold tabular-nums text-foreground">
                                    {formatAmount(totalPayable)}
                                </p>
                            </div>

                            <div className="rounded-lg border border-border bg-primary/5 p-4">
                                <p className="text-sm text-muted-foreground">
                                    Total Paying
                                </p>
                                <p className="mt-2 text-xl font-bold tabular-nums text-primary">
                                    {formatAmount(totalPayNow)}
                                </p>
                            </div>

                            <div className="rounded-lg border border-border bg-muted/20 p-4">
                                <p className="text-sm text-muted-foreground">
                                    Remaining Due
                                </p>
                                <p className={`mt-2 text-xl font-bold tabular-nums ${totalDue > 0
                                    ? "text-destructive"
                                    : "text-success"
                                    }`}>
                                    {formatAmount(totalDue)}
                                </p>
                            </div>

                        </div>

                        <div className="mt-5 flex flex-col-reverse justify-between gap-4 border-t border-border pt-5 sm:flex-row sm:items-center">

                            <p className="text-xs text-muted-foreground">
                                {selectedFees.length} fee item(s) selected
                            </p>

                            <Button
                                type="submit"
                                disabled={
                                    isCollecting ||
                                    selectedFees.length === 0 ||
                                    totalPayNow <= 0
                                }
                                className="w-full sm:w-auto"
                            >
                                <CheckCircle2 className="size-4" />
                                {isCollecting
                                    ? "Collecting..."
                                    : "Collect Payment"}
                            </Button>

                        </div>
                    </section>
                </form>
            </FormProvider>
        </div>
    );
}

/* =========================
   Student Info Component
========================= */

function StudentInfo({
    label,
    value,
    highlight = false,
}: {
    label: string;
    value: string;
    highlight?: boolean;
}) {
    return (
        <div className="min-w-0">
            <p className="mb-1 text-xs font-medium text-muted-foreground">
                {label}
            </p>
            <p className={`break-words text-sm font-semibold ${highlight ? "text-primary" : "text-foreground"
                }`}>
                {value}
            </p>
        </div>
    );
}

/* =========================
   Summary Component
========================= */

function SummaryItem({
    label,
    value,
    valueClass = "text-foreground",
}: {
    label: string;
    value: string;
    valueClass?: string;
}) {
    return (
        <div>
            <p className="text-xs text-muted-foreground">
                {label}
            </p>
            <p className={`mt-1 font-semibold tabular-nums ${valueClass}`}>
                {value}
            </p>
        </div>
    );
}
