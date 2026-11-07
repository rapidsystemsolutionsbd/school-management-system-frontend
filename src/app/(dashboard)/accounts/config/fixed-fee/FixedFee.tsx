"use client";

import { useState } from "react";
import { UserRound } from "lucide-react";

import { Button } from "@/components/common/buttons";
import {
    ReusableFilter,
    type IStudentFilter,
} from "@/components/common/filter/ReusableFilter";

import type { IFeeSubHeadRemoveResponse } from "./fee-sub-head-remove-list.types";

/* =========================
   Initial Data
========================= */

export const initialFeeSubHeadRemovals: IFeeSubHeadRemoveResponse[] = [
    {
        id: "fee-sub-head-remove-001",
        studentId: "STU-2026-001",
        name: "Rahim Ahmed",
        roll: "101",
        amount: "500",
    },
    {
        id: "fee-sub-head-remove-002",
        studentId: "STU-2026-002",
        name: "Karim Hasan",
        roll: "102",
        amount: "1000",
    },
    {
        id: "fee-sub-head-remove-003",
        studentId: "STU-2026-003",
        name: "Nusrat Jahan",
        roll: "103",
        amount: "",
    },
    {
        id: "fee-sub-head-remove-004",
        studentId: "STU-2026-004",
        name: "Sadia Islam",
        roll: "104",
        amount: "1500",
    },
    {
        id: "fee-sub-head-remove-005",
        studentId: "STU-2026-005",
        name: "Tanvir Hossain",
        roll: "105",
        amount: "",
    },
    {
        id: "fee-sub-head-remove-006",
        studentId: "STU-2026-006",
        name: "Ayesha Akter",
        roll: "106",
        amount: "2000",
    },
    {
        id: "fee-sub-head-remove-007",
        studentId: "STU-2026-007",
        name: "Sakib Rahman",
        roll: "107",
        amount: "",
    },
    {
        id: "fee-sub-head-remove-008",
        studentId: "STU-2026-008",
        name: "Mim Akter",
        roll: "108",
        amount: "2500",
    },
    {
        id: "fee-sub-head-remove-009",
        studentId: "STU-2026-009",
        name: "Fahim Chowdhury",
        roll: "109",
        amount: "",
    },
    {
        id: "fee-sub-head-remove-010",
        studentId: "STU-2026-010",
        name: "Jannatul Ferdous",
        roll: "110",
        amount: "500",
    },
];

/* =========================
   Fixed Fee Component
========================= */

export default function FixedFee() {
    const [students, setStudents] = useState<IFeeSubHeadRemoveResponse[]>(
        initialFeeSubHeadRemovals
    );

    const [isSearching, setIsSearching] = useState(false);
    const [hasSearched, setHasSearched] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    /* Update Student Amount */

    const handleAmountChange = (id: string, amount: string) => {
        setStudents((previous) =>
            previous.map((student) =>
                student.id === id
                    ? { ...student, amount }
                    : student
            )
        );
    };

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

    /* Save Fixed Fee Configuration */

    const handleSave = async () => {
        setIsSaving(true);

        try {
            const payload = students.map((student) => ({
                studentId: student.id,
                amount: Number(student.amount) || 0,
            }));

            console.log("Fixed Fee Payload:", payload);

            // TODO: Replace with RTK Query mutation.
            // await saveFixedFee(payload).unwrap();
        } catch (error) {
            console.error("Failed to save fixed fee:", error);
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="w-full space-y-5">
            {/* Student Filter */}

            <ReusableFilter
                fields={["year", "section", "feeHead", "feeSubHead"]}
                multiple={["feeSubHead"]}
                onSearch={handleSearch}
                isSearching={isSearching}
            />

            {/* Student Table */}

            {hasSearched && (
                <div className="space-y-4">
                    <div className="overflow-hidden rounded-xl border border-border bg-card">
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-225 border-collapse text-sm">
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

                                        <th className="w-28 px-4 py-4 text-center font-semibold">
                                            Roll
                                        </th>

                                        <th className="min-w-55 px-4 py-4 font-semibold">
                                            Amount
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-border">
                                    {students.map((student, index) => (
                                        <tr
                                            key={student.id}
                                            className="border-b border-border transition-colors hover:bg-muted/30"
                                        >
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

                                            {/* Amount Input */}

                                            <td className="px-4 py-4">
                                                <input
                                                    type="number"
                                                    min="0"
                                                    step="0.01"
                                                    value={student.amount ?? ""}
                                                    onChange={(event) =>
                                                        handleAmountChange(
                                                            student.id,
                                                            event.target.value
                                                        )
                                                    }
                                                    placeholder="Enter amount"
                                                    className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-primary"
                                                />
                                            </td>
                                        </tr>
                                    ))}

                                    {students.length === 0 && (
                                        <tr>
                                            <td
                                                colSpan={5}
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
                                {isSaving ? "Saving..." : "Save Configuration"}
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}