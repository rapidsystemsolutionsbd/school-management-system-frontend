
"use client";

import { useMemo, useState } from "react";
import { Trash2, UserRound } from "lucide-react";

import { Button } from "@/components/common/buttons";
import { ReusableFilter, type IStudentFilter } from "@/components/common/filter/ReusableFilter";

import type { IFeeSubHeadRemoveListDeleteRequest, IFeeSubHeadRemoveResponse } from "./fee-sub-head-remove-list.types";

/* =========================
   Initial Data
========================= */

export const initialFeeSubHeadRemovals: IFeeSubHeadRemoveResponse[] = [
    {
        id: "1",
        studentId: "STU-2026-001",
        name: "Rahim Ahmed",
        roll: "101",
        removedFee: [
            {
                id: "fee-001",
                name: "Tuition Fees",
                removedFeeSubhead: [
                    { id: "sub-001", name: "January" },
                    { id: "sub-002", name: "February" },
                ],
            },
            {
                id: "fee-002",
                name: "Annual Fees",
                removedFeeSubhead: [
                    { id: "sub-003", name: "Yearly" },
                ],
            },
        ],
    },
    {
        id: "2",
        studentId: "STU-2026-002",
        name: "Karim Hasan",
        roll: "102",
        removedFee: [
            {
                id: "fee-001",
                name: "Tuition Fees",
                removedFeeSubhead: [
                    { id: "sub-001", name: "January" },
                    { id: "sub-002", name: "February" },
                    { id: "sub-003", name: "March" },
                ],
            },
        ],
    },
    {
        id: "3",
        studentId: "STU-2026-003",
        name: "Nusrat Jahan",
        roll: "103",
        removedFee: [
            {
                id: "fee-003",
                name: "Exam Fees",
                removedFeeSubhead: [
                    { id: "sub-004", name: "Half Yearly Exam" },
                    { id: "sub-005", name: "Annual Exam" },
                ],
            },
        ],
    },
    {
        id: "4",
        studentId: "STU-2026-004",
        name: "Sadia Islam",
        roll: "104",
        removedFee: [
            {
                id: "fee-002",
                name: "Annual Fees",
                removedFeeSubhead: [
                    { id: "sub-001", name: "Yearly" },
                    { id: "sub-006", name: "December" },
                ],
            },
        ],
    },
    {
        id: "5",
        studentId: "STU-2026-005",
        name: "Tanvir Hossain",
        roll: "105",
        removedFee: [
            {
                id: "fee-003",
                name: "Exam Fees",
                removedFeeSubhead: [
                    { id: "sub-007", name: "Pre Test Exam" },
                    { id: "sub-008", name: "Test Exam" },
                ],
            },
        ],
    },
    {
        id: "6",
        studentId: "STU-2026-006",
        name: "Ayesha Akter",
        roll: "106",
        removedFee: [
            {
                id: "fee-001",
                name: "Tuition Fees",
                removedFeeSubhead: [
                    { id: "sub-001", name: "January" },
                    { id: "sub-002", name: "February" },
                    { id: "sub-003", name: "March" },
                ],
            },
            {
                id: "fee-002",
                name: "Annual Fees",
                removedFeeSubhead: [
                    { id: "sub-003", name: "Yearly" },
                ],
            },
        ],
    },
    {
        id: "7",
        studentId: "STU-2026-007",
        name: "Sakib Rahman",
        roll: "107",
        removedFee: [
            {
                id: "fee-003",
                name: "Exam Fees",
                removedFeeSubhead: [
                    { id: "sub-004", name: "Half Yearly Exam" },
                    { id: "sub-005", name: "Annual Exam" },
                ],
            },
        ],
    },
    {
        id: "8",
        studentId: "STU-2026-008",
        name: "Mim Akter",
        roll: "108",
        removedFee: [
            {
                id: "fee-001",
                name: "Tuition Fees",
                removedFeeSubhead: [
                    { id: "sub-001", name: "January" },
                    { id: "sub-002", name: "February" },
                    { id: "sub-003", name: "March" },
                    { id: "sub-004", name: "April" },
                ],
            },
        ],
    },
    {
        id: "9",
        studentId: "STU-2026-009",
        name: "Fahim Chowdhury",
        roll: "109",
        removedFee: [
            {
                id: "fee-002",
                name: "Annual Fees",
                removedFeeSubhead: [
                    { id: "sub-003", name: "Yearly" },
                ],
            },
            {
                id: "fee-004",
                name: "Admission Fees",
                removedFeeSubhead: [
                    { id: "sub-009", name: "Registration Fee" },
                ],
            },
        ],
    },
    {
        id: "10",
        studentId: "STU-2026-010",
        name: "Jannatul Ferdous",
        roll: "110",
        removedFee: [
            {
                id: "fee-003",
                name: "Exam Fees",
                removedFeeSubhead: [
                    { id: "sub-005", name: "Annual Exam" },
                    { id: "sub-008", name: "Test Exam" },
                ],
            },
        ],
    },
];



interface IFlatFeeSubHeadRow {
    key: string;
    studentId: string;
    studentName: string;
    studentRecordId: string;
    roll: string;
    feeId: string;
    feeName: string;
    subHeadId: string;
    subHeadName: string;
}

export default function FeeSubHeadRemoveList() {
    const [students, setStudents] = useState<IFeeSubHeadRemoveResponse[]>(
        initialFeeSubHeadRemovals
    );

    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const [isSearching, setIsSearching] = useState(false);
    const [hasSearched, setHasSearched] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    /* Flatten Student Fee Data */
    const tableRows = useMemo<IFlatFeeSubHeadRow[]>(() => {
        return students.flatMap((student) =>
            student.removedFee.flatMap((fee) =>
                fee.removedFeeSubhead.map((subHead) => ({
                    key: `${student.id}-${fee.id}-${subHead.id}`,
                    studentId: student.studentId,
                    studentName: student.name,
                    studentRecordId: student.id,
                    roll: student.roll,
                    feeId: fee.id,
                    feeName: fee.name,
                    subHeadId: subHead.id,
                    subHeadName: subHead.name,
                }))
            )
        );
    }, [students]);

    /* Select / Unselect Individual Row */
    const handleRowSelection = (key: string) => {
        setSelectedRows((previous) =>
            previous.includes(key)
                ? previous.filter((item) => item !== key)
                : [...previous, key]
        );
    };

    /* Select All Rows */
    const handleSelectAll = () => {
        if (selectedRows.length === tableRows.length) {
            setSelectedRows([]);
        } else {
            setSelectedRows(tableRows.map((row) => row.key));
        }
    };

    /* Search Students */
    const handleSearch = async (_values: IStudentFilter) => {
        setIsSearching(true);
        setHasSearched(false);
        setSelectedRows([]);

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

    /* Delete Selected Fee Subheads */
    const handleDelete = async () => {
        if (selectedRows.length === 0) return;

        setIsDeleting(true);

        try {
            const selectedSet = new Set(selectedRows);

            const payload: IFeeSubHeadRemoveListDeleteRequest[] = students
                .map((student) => {
                    const removedFee = student.removedFee
                        .map((fee) => ({
                            feeHeadId: fee.id,
                            removedFeeSubhead: fee.removedFeeSubhead.filter(
                                (subHead) =>
                                    selectedSet.has(
                                        `${student.id}-${fee.id}-${subHead.id}`
                                    )
                            ).map((subHead) => subHead.id),
                        }))
                        .filter((fee) => fee.removedFeeSubhead.length > 0);

                    if (removedFee.length === 0) return null;

                    return {
                        studentId: student.id,
                        removedFee,
                    };
                })
                .filter(
                    (item): item is IFeeSubHeadRemoveListDeleteRequest =>
                        item !== null
                );

            console.log("Delete Fee Sub Head Payload:", payload);

            // TODO: Replace with RTK Query delete mutation.
            // await deleteFeeSubHead(payload).unwrap();

            // After successful API response:
            // setStudents((previous) =>
            //     previous.map((student) => ({
            //         ...student,
            //         removedFee: student.removedFee
            //             .map((fee) => ({
            //                 ...fee,
            //                 removedFeeSubhead: fee.removedFeeSubhead.filter(
            //                     (subHead) =>
            //                         !selectedSet.has(
            //                             `${student.id}-${fee.id}-${subHead.id}`
            //                         )
            //                 ),
            //             }))
            //             .filter((fee) => fee.removedFeeSubhead.length > 0),
            //     })).filter((student) => student.removedFee.length > 0)
            // );

            // setSelectedRows([]);
        } catch (error) {
            console.error("Failed to delete fee subheads:", error);
        } finally {
            setIsDeleting(false);
        }
    };

    const allSelected =
        tableRows.length > 0 &&
        selectedRows.length === tableRows.length;

    return (
        <div className="w-full space-y-5">

            {/* Student Filter */}
            <ReusableFilter
                fields={["year", "section"]}
                onSearch={handleSearch}
                isSearching={isSearching}
            />

            {/* Fee Sub Head Table */}
            {hasSearched && (
                <div className="space-y-4">

                    <div className="overflow-hidden rounded-xl border border-border bg-card">

                        <div className="overflow-x-auto">
                            <table className="w-full min-w-275 border-collapse text-sm">

                                <thead className="bg-muted/50">
                                    <tr className="border-b border-border text-left">

                                        {/* Checkbox */}
                                        <th className="w-14 px-4 py-4 text-center">
                                            <input
                                                type="checkbox"
                                                checked={allSelected}
                                                onChange={handleSelectAll}
                                                disabled={tableRows.length === 0}
                                                className="size-4 cursor-pointer accent-primary"
                                            />
                                        </th>

                                        <th className="min-w-40 px-4 py-4 font-semibold">
                                            Student ID
                                        </th>

                                        <th className="min-w-50 px-4 py-4 font-semibold">
                                            Student Name
                                        </th>

                                        <th className="w-24 px-4 py-4 text-center font-semibold">
                                            Roll
                                        </th>

                                        <th className="min-w-40 px-4 py-4 font-semibold">
                                            Fee Head
                                        </th>

                                        <th className="min-w-55 px-4 py-4 font-semibold">
                                            Fee Sub Head
                                        </th>

                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-border">

                                    {tableRows.map((row) => (
                                        <tr
                                            key={row.key}
                                            className={`border-b border-border transition-colors hover:bg-muted/30 ${selectedRows.includes(row.key)
                                                ? "bg-primary/5"
                                                : ""
                                                }`}
                                        >
                                            {/* Checkbox */}
                                            <td className="px-4 py-4 text-center">
                                                <input
                                                    type="checkbox"
                                                    checked={selectedRows.includes(row.key)}
                                                    onChange={() =>
                                                        handleRowSelection(row.key)
                                                    }
                                                    className="size-4 cursor-pointer accent-primary"
                                                />
                                            </td>

                                            {/* Student ID */}
                                            <td className="px-4 py-4">
                                                <span className="font-medium text-primary">
                                                    {row.studentId}
                                                </span>
                                            </td>

                                            {/* Student Name */}
                                            <td className="px-4 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                                                        <UserRound className="size-4" />
                                                    </div>

                                                    <span className="font-semibold text-foreground">
                                                        {row.studentName}
                                                    </span>
                                                </div>
                                            </td>

                                            {/* Roll */}
                                            <td className="px-4 py-4 text-center">
                                                <span className="font-medium text-foreground">
                                                    {row.roll}
                                                </span>
                                            </td>

                                            {/* Fee Head */}
                                            <td className="px-4 py-4">
                                                <span className="font-medium text-foreground">
                                                    {row.feeName}
                                                </span>
                                            </td>

                                            {/* Fee Sub Head */}
                                            <td className="px-4 py-4">
                                                <span className="inline-flex rounded-md bg-danger/10 px-3 py-1.5 font-medium text-danger">
                                                    {row.subHeadName}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}

                                    {tableRows.length === 0 && (
                                        <tr>
                                            <td
                                                colSpan={6}
                                                className="px-4 py-10 text-center text-muted"
                                            >
                                                No removed fee subheads found.
                                            </td>
                                        </tr>
                                    )}

                                </tbody>
                            </table>
                        </div>

                        {/* Footer */}
                        <div className="flex flex-col gap-3 border-t border-border bg-muted/30 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">

                            <div className="space-y-1">
                                <p className="text-sm font-medium text-foreground">
                                    Total Records: {tableRows.length}
                                </p>

                                <p className="text-xs text-muted">
                                    Selected for deletion: {selectedRows.length}
                                </p>
                            </div>

                            <Button
                                type="cancel"
                                onClick={handleDelete}
                                disabled={
                                    isDeleting || selectedRows.length === 0
                                }
                                className="bg-danger text-white hover:bg-danger/90"
                            >
                                <Trash2 className="mr-2 size-4" />

                                {isDeleting
                                    ? "Deleting..."
                                    : `Delete Selected (${selectedRows.length})`}
                            </Button>

                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}