"use client";

import { useCallback, useEffect, useState } from "react";
import { UserRound } from "lucide-react";
import {
    FormProvider,
    useForm,
    useWatch,
} from "react-hook-form";

import { Button } from "@/components/common/buttons";
import {
    ReusableFilter,
    type IStudentFilter,
} from "@/components/common/filter/ReusableFilter";

import type { IFeeSubHeadRemoveResponse } from "./weaiver";
import GroupCheckboxDropdown from "@/components/form/GroupCheckboxDropdown";
import { useSetupOptions } from "@/hooks/useSetupOptions";

/* =========================
   Types
========================= */

interface IFeeSubHeadRemoveForm {
    feeSubHead: string[];
    amount: string;
    reference: string;
}

type IWaiverStudent = IFeeSubHeadRemoveResponse & {
    amount: string;
    reference: string;
};

/* =========================
   Options
========================= */

const referenceOptions = [
    { label: "Select Reference", value: "" },
    { label: "Scholarship", value: "scholarship" },
    { label: "Waiver", value: "waiver" },
    { label: "Adjustment", value: "adjustment" },
    { label: "Management Approval", value: "management-approval" },
];

/* =========================
   Initial Data
========================= */

export const initialFeeSubHeadRemovals: IWaiverStudent[] = [
    {
        id: "fee-sub-head-remove-001",
        studentId: "STU-2026-001",
        name: "Rahim Ahmed",
        roll: "101",
        feeSubHead: ["Yearly", "January", "February"],
        amount: "500",
        reference: "scholarship",
    },
    {
        id: "fee-sub-head-remove-002",
        studentId: "STU-2026-002",
        name: "Karim Hasan",
        roll: "102",
        feeSubHead: ["January", "February", "March"],
        amount: "1000",
        reference: "waiver",
    },
    {
        id: "fee-sub-head-remove-003",
        studentId: "STU-2026-003",
        name: "Nusrat Jahan",
        roll: "103",
        feeSubHead: ["Half Yearly Exam", "Annual Exam"],
        amount: "",
        reference: "",
    },
    {
        id: "fee-sub-head-remove-004",
        studentId: "STU-2026-004",
        name: "Sadia Islam",
        roll: "104",
        feeSubHead: ["Yearly", "December"],
        amount: "1500",
        reference: "adjustment",
    },
    {
        id: "fee-sub-head-remove-005",
        studentId: "STU-2026-005",
        name: "Tanvir Hossain",
        roll: "105",
        feeSubHead: ["Pre Test Exam", "Test Exam"],
        amount: "",
        reference: "",
    },
    {
        id: "fee-sub-head-remove-006",
        studentId: "STU-2026-006",
        name: "Ayesha Akter",
        roll: "106",
        feeSubHead: ["Yearly", "January", "February", "March"],
        amount: "2000",
        reference: "scholarship",
    },
    {
        id: "fee-sub-head-remove-007",
        studentId: "STU-2026-007",
        name: "Sakib Rahman",
        roll: "107",
        feeSubHead: ["Half Yearly Exam", "Annual Exam"],
        amount: "",
        reference: "",
    },
    {
        id: "fee-sub-head-remove-008",
        studentId: "STU-2026-008",
        name: "Mim Akter",
        roll: "108",
        feeSubHead: ["January", "February", "March", "April"],
        amount: "2500",
        reference: "waiver",
    },
    {
        id: "fee-sub-head-remove-009",
        studentId: "STU-2026-009",
        name: "Fahim Chowdhury",
        roll: "109",
        feeSubHead: ["Yearly", "Registration Fee"],
        amount: "",
        reference: "",
    },
    {
        id: "fee-sub-head-remove-010",
        studentId: "STU-2026-010",
        name: "Jannatul Ferdous",
        roll: "110",
        feeSubHead: ["Annual Exam", "Test Exam"],
        amount: "500",
        reference: "management-approval",
    },
];

/* =========================
   Student Fee Sub Head Row
========================= */

interface StudentFeeSubHeadRowProps {
    student: IWaiverStudent;
    index: number;
    onSelectionChange: (
        id: string,
        values: IFeeSubHeadRemoveForm
    ) => void;
}

function StudentFeeSubHeadRow({
    student,
    index,
    onSelectionChange,
}: StudentFeeSubHeadRowProps) {
    const form = useForm<IFeeSubHeadRemoveForm>({
        defaultValues: {
            feeSubHead: student.feeSubHead ?? [],
            amount: student.amount ?? "",
            reference: student.reference ?? "",
        },
    });

    const { feeSubHeadOptions } = useSetupOptions()


    const selectedFeeSubHeads = useWatch({
        control: form.control,
        name: "feeSubHead",
    });

    const amount = useWatch({
        control: form.control,
        name: "amount",
    });

    const reference = useWatch({
        control: form.control,
        name: "reference",
    });

    useEffect(() => {
        onSelectionChange(student.id, {
            feeSubHead: selectedFeeSubHeads ?? [],
            amount: amount ?? "",
            reference: reference ?? "",
        });
    }, [
        student.id,
        selectedFeeSubHeads,
        amount,
        reference,
        onSelectionChange,
    ]);

    return (
        <tr className="border-b border-border transition-colors hover:bg-muted/30">
            {/* SL */}
            <td className="px-4 py-4 text-center text-muted">
                {index + 1}
            </td>

            {/* Student ID */}
            <td className="px-4 py-4">
                <span className="font-medium text-primary">
                    {student.studentId}
                </span>
            </td>

            {/* Student Name */}
            <td className="px-4 py-4">
                <div className="flex items-center gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <UserRound className="size-4" />
                    </div>

                    <span className="font-semibold text-foreground">
                        {student.name}
                    </span>
                </div>
            </td>

            {/* Roll */}
            <td className="px-4 py-4 text-center">
                <span className="font-medium text-foreground">
                    {student.roll}
                </span>
            </td>

            {/* Fee Sub Head */}
            <td className="min-w-87.5 px-4 py-4">
                <FormProvider {...form}>
                    <GroupCheckboxDropdown<IFeeSubHeadRemoveForm>
                        name="feeSubHead"
                        title="Fee Sub Head"
                        activeOptions={feeSubHeadOptions}
                        placeholder="Select Fee Sub Heads"
                    />
                </FormProvider>
            </td>

            {/* Amount Input */}
            <td className="min-w-40 px-4 py-4">
                <input
                    type="number"
                    min="0"
                    step="0.01"
                    {...form.register("amount")}
                    placeholder="Enter amount"
                    className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-primary"
                />
            </td>

            {/* Reference Dropdown */}
            <td className="min-w-52 px-4 py-4">
                <select
                    {...form.register("reference")}
                    className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground outline-none transition-colors focus:border-primary"
                >
                    {referenceOptions.map((option) => (
                        <option
                            key={option.value}
                            value={option.value}
                        >
                            {option.label}
                        </option>
                    ))}
                </select>
            </td>
        </tr>
    );
}

/* =========================
   Main Component
========================= */

export default function WaiverConfig() {
    const [students, setStudents] = useState<IWaiverStudent[]>(
        initialFeeSubHeadRemovals
    );

    const [isSearching, setIsSearching] = useState(false);
    const [hasSearched, setHasSearched] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    /* Update Student Row */
    const handleSelectionChange = useCallback(
        (
            id: string,
            values: IFeeSubHeadRemoveForm
        ) => {
            setStudents((previous) =>
                previous.map((item) =>
                    item.id === id
                        ? {
                            ...item,
                            ...values,
                        }
                        : item
                )
            );
        },
        []
    );

    /* Search Students */
    const handleSearch = async (_values: IStudentFilter) => {
        setIsSearching(true);
        setHasSearched(false);

        try {
            // TODO: Replace with RTK Query student search.
            setStudents(initialFeeSubHeadRemovals);
            setHasSearched(true);
        } catch (error) {
            console.error("Failed to load students:", error);
        } finally {
            setIsSearching(false);
        }
    };

    /* Save Configuration */
    const handleSave = async () => {
        setIsSaving(true);

        try {
            const payload: IWaiverStudent[] = students.map((item) => ({
                id: item.id,
                studentId: item.studentId,
                name: item.name,
                roll: item.roll,
                feeSubHead: item.feeSubHead,
                amount: item.amount,
                reference: item.reference,
            }));

            console.log("Waiver Configuration Payload:", payload);

            // TODO: Replace with RTK Query mutation.
        } catch (error) {
            console.error(
                "Failed to save waiver configuration:",
                error
            );
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="w-full space-y-5">
            {/* Student Filter */}
            <ReusableFilter
                fields={["year", "section", "feeHead"]}
                onSearch={handleSearch}
                isSearching={isSearching}
            />

            {/* Student Table */}
            {hasSearched && (
                <div className="space-y-4">
                    <div className="overflow-hidden rounded-xl border border-border bg-card">
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-300 border-collapse text-sm">
                                <thead className="bg-muted/50">
                                    <tr className="border-b border-border text-left">
                                        <th className="w-16 px-4 py-4 text-center font-semibold">
                                            SL
                                        </th>

                                        <th className="min-w-45 px-4 py-4 font-semibold">
                                            Student ID
                                        </th>

                                        <th className="min-w-55 px-4 py-4 font-semibold">
                                            Student Name
                                        </th>

                                        <th className="w-24 px-4 py-4 text-center font-semibold">
                                            Roll
                                        </th>

                                        <th className="min-w-87.5 px-4 py-4 font-semibold">
                                            Fee Sub Heads
                                        </th>

                                        <th className="min-w-40 px-4 py-4 font-semibold">
                                            Amount
                                        </th>

                                        <th className="min-w-52 px-4 py-4 font-semibold">
                                            Reference
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-border">
                                    {students.map((student, index) => (
                                        <StudentFeeSubHeadRow
                                            key={student.id}
                                            student={student}
                                            index={index}
                                            onSelectionChange={handleSelectionChange}
                                        />
                                    ))}

                                    {students.length === 0 && (
                                        <tr>
                                            <td
                                                colSpan={7}
                                                className="px-4 py-10 text-center text-muted"
                                            >
                                                No students found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Footer */}
                        <div className="flex flex-col gap-3 border-t border-border bg-muted/30 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                            <p className="text-sm text-muted">
                                Total Students: {students.length}
                            </p>

                            <Button
                                type="submit"
                                onClick={handleSave}
                                disabled={isSaving || students.length === 0}
                            >
                                {isSaving
                                    ? "Saving..."
                                    : "Save Configuration"}
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}