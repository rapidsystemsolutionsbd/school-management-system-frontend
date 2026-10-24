
"use client";

import { useMemo, useState } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Form } from "@/components/form";
import {
    ReusableFilter,
    type IStudentFilter,
} from "@/components/common/filter/ReusableFilter";
import {
    DataTable,
    type TableColumn,
} from "@/components/common/tables";
import { ReportActions } from "@/components/common/export/ReportActions";

import type { ReportConfig, ReportColumn } from "./report.types";

import type { IStudentForm } from "../registration/student.types";
import { getStudentDefaultValues } from "../registration/student.constants";
import { studentSchema } from "../registration/student.schema";
import {
    demoStudents,
    type IStudentSummary,
} from "./student-summary.data";

type SummaryField =
    | "className"
    | "section"
    | "group"
    | "religion"
    | "gender"
    | "age";

interface ISummaryRow {
    id: string;
    className: string;
    section: string;
    group: string;
    religion: string;
    gender: string;
    age: string;
    count: number;
}

const fieldOrder: SummaryField[] = [
    "className",
    "section",
    "group",
    "religion",
    "gender",
    "age",
];

const fieldLabels: Record<SummaryField, string> = {
    className: "Class",
    section: "Section",
    group: "Group",
    religion: "Religion",
    gender: "Gender",
    age: "Age",
};

const summaryOptions: {
    key: SummaryField;
    label: string;
}[] = [
        { key: "className", label: "Class" },
        { key: "section", label: "Section" },
        { key: "group", label: "Group" },
        { key: "religion", label: "Religion" },
        { key: "gender", label: "Gender" },
        { key: "age", label: "Age" },
    ];

const defaultSelectedFields: SummaryField[] = ["className"];

function getStudentFieldValues(
    student: IStudentSummary,
): Record<SummaryField, string> {
    return {
        className: student.className || "Unknown",
        section: student.section || "Unknown",
        group: student.group || "Unknown",
        religion: student.religion || "Unknown",
        gender: student.gender || "Unknown",
        age: `${student.age} years`,
    };
}

function compareValues(
    first: string,
    second: string,
    field: SummaryField,
): number {
    if (field === "age") {
        const firstAge = Number.parseInt(first, 10);
        const secondAge = Number.parseInt(second, 10);

        return firstAge - secondAge;
    }

    return first.localeCompare(second, undefined, {
        numeric: true,
        sensitivity: "base",
    });
}

function getSummaryRows(
    students: IStudentSummary[],
    selectedFields: SummaryField[],
): ISummaryRow[] {
    const fields = fieldOrder.filter((field) =>
        selectedFields.includes(field),
    );

    if (students.length === 0) {
        return [];
    }

    if (fields.length === 0) {
        return [
            {
                id: "all-students",
                className: "",
                section: "",
                group: "",
                religion: "",
                gender: "",
                age: "",
                count: students.length,
            },
        ];
    }

    const counts = new Map<
        string,
        {
            values: Record<SummaryField, string>;
            count: number;
        }
    >();

    for (const student of students) {
        const values = getStudentFieldValues(student);

        // Group by the selected combination of fields.
        const key = JSON.stringify(
            fields.map((field) => values[field]),
        );

        const existing = counts.get(key);

        if (existing) {
            existing.count += 1;
        } else {
            counts.set(key, {
                values,
                count: 1,
            });
        }
    }

    return Array.from(counts.entries())
        .sort(([, first], [, second]) => {
            // Always follow the hierarchy:
            // Class > Section > Group > Religion > Gender > Age.
            for (const field of fields) {
                const comparison = compareValues(
                    first.values[field],
                    second.values[field],
                    field,
                );

                if (comparison !== 0) {
                    return comparison;
                }
            }

            return 0;
        })
        .map(([id, item]) => ({
            id,
            className: fields.includes("className")
                ? item.values.className
                : "",
            section: fields.includes("section")
                ? item.values.section
                : "",
            group: fields.includes("group")
                ? item.values.group
                : "",
            religion: fields.includes("religion")
                ? item.values.religion
                : "",
            gender: fields.includes("gender")
                ? item.values.gender
                : "",
            age: fields.includes("age")
                ? item.values.age
                : "",
            count: item.count,
        }));
}

interface StudentSummaryReportProps {
    initialYear?: string;
}

export default function StudentSummaryReport({
    initialYear = "",
}: StudentSummaryReportProps) {
    const [students, setStudents] = useState<IStudentSummary[]>([]);
    const [selectedFields, setSelectedFields] =
        useState<SummaryField[]>(defaultSelectedFields);
    const [selectedYear, setSelectedYear] = useState(initialYear);
    const [hasSearched, setHasSearched] = useState(false);
    const [isSearching, setIsSearching] = useState(false);

    const form = useForm<IStudentForm>({
        resolver: zodResolver(studentSchema) as Resolver<IStudentForm>,
        defaultValues: getStudentDefaultValues(),
        mode: "onBlur",
    });

    const handleSearch = async (values: IStudentFilter) => {
        setIsSearching(true);
        setHasSearched(false);

        try {
            const year = String(values.year ?? "").trim();

            if (!year) {
                setStudents([]);
                setSelectedYear("");
                return;
            }

            setSelectedYear(year);

            // Replace with your RTK Query API request when available.
            const result = demoStudents.filter(
                (student) => student.academicYear === year,
            );

            setStudents(result);
            setHasSearched(true);
        } catch (error) {
            console.error("Failed to load student summary:", error);
            setStudents([]);
        } finally {
            setIsSearching(false);
        }
    };

    const summaryRows = useMemo(
        () => getSummaryRows(students, selectedFields),
        [students, selectedFields],
    );

    const visibleFields = fieldOrder.filter((field) =>
        selectedFields.includes(field),
    );

    const tableColumns: TableColumn<ISummaryRow>[] = [
        ...visibleFields.map(
            (field): TableColumn<ISummaryRow> => ({
                key: field,
                header: fieldLabels[field],
                className: "whitespace-nowrap",
                render: (value: unknown, row: ISummaryRow, index: number) => {
                    const currentValue = String(value ?? "");

                    if (!currentValue) {
                        return "-";
                    }

                    if (index === 0) {
                        return currentValue;
                    }

                    const previous = summaryRows[index - 1];
                    const fieldIndex = visibleFields.indexOf(field);

                    // All earlier selected fields must match
                    // before this repeated value can be collapsed.
                    const sameParent = visibleFields
                        .slice(0, fieldIndex)
                        .every(
                            (parent) => row[parent] === previous[parent],
                        );

                    if (
                        sameParent &&
                        row[field] === previous[field]
                    ) {
                        return "↳";
                    }

                    return currentValue;
                },
            }),
        ),
        {
            key: "count",
            header: "Student Number",
            className: "whitespace-nowrap text-right",
            render: (value) => String(value ?? 0),
        },
    ];

    const toggleField = (field: SummaryField) => {
        setSelectedFields((previous) =>
            previous.includes(field)
                ? previous.filter((item) => item !== field)
                : [...previous, field],
        );
    };

    const reportColumns: ReportColumn<ISummaryRow>[] = [
        ...visibleFields.map(
            (field): ReportColumn<ISummaryRow> => ({
                key: field,
                header: fieldLabels[field],
                width: 20,
            }),
        ),
        {
            key: "count",
            header: "Student Number",
            width: 18,
        },
    ];

    const reportConfig: ReportConfig<ISummaryRow> = {
        title: "Student Summary Report",
        fileName: `student-summary-${selectedYear || "year"}`,
        schoolName: "Central Coronation High School",
        schoolAddress: "Duptara, Araihazar, Narayanganj",
        logoUrl: "/logo.jpg",
        footerText: "School Management System",
        metadata: [
            {
                label: "Academic Year",
                value: selectedYear || "-",
            },
            {
                label: "Total Students",
                value: students.length,
            },
            {
                label: "Selected Categories",
                value:
                    visibleFields
                        .map((field) => fieldLabels[field])
                        .join(", ") || "All Students",
            },
            {
                label: "Date",
                value: new Date().toLocaleDateString(),
            },
        ],
        columns: reportColumns,
        data: summaryRows,
    };

    return (
        <Form form={form} onSubmit={() => undefined}>
            <div className="w-full space-y-5">
                <ReusableFilter
                    fields={["year"]}
                    onSearch={handleSearch}
                    isSearching={isSearching}
                />

                {hasSearched && (
                    <div className="space-y-5">
                        {/* Total students */}
                        <div className="rounded-xl border border-border bg-card p-5">
                            <p className="text-sm font-medium text-muted">
                                Total Students
                            </p>

                            <p className="mt-2 text-3xl font-bold text-foreground">
                                {students.length}
                            </p>

                            <p className="mt-1 text-sm text-muted">
                                Academic Year: {selectedYear}
                            </p>
                        </div>

                        {/* Summary categories */}
                        <div className="space-y-3 rounded-xl border border-border bg-card p-5">
                            <div>
                                <h2 className="text-lg font-semibold text-foreground">
                                    Summary Categories
                                </h2>

                                <p className="text-sm text-muted">
                                    Choose the fields for hierarchical
                                    grouping. Class, Section, Group,
                                    Religion, Gender and Age follow
                                    this order.
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                                {summaryOptions.map((option) => (
                                    <label
                                        key={option.key}
                                        className={`flex items-center gap-2 rounded-lg border border-border p-3 text-sm text-foreground ${option.key === "className"
                                            ? "cursor-not-allowed bg-muted/10"
                                            : "cursor-pointer hover:bg-muted/10"
                                            }`}    >
                                        <input
                                            type="checkbox"
                                            checked={selectedFields.includes(option.key)}
                                            disabled={option.key === "className"}
                                            onChange={() => {
                                                if (option.key === "className") return;
                                                toggleField(option.key);
                                            }}
                                            className="size-4 accent-primary disabled:cursor-not-allowed disabled:opacity-70"
                                        />

                                        <span>{option.label}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Hierarchical summary table */}
                        <div className="space-y-4">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div>
                                    <h2 className="text-lg font-semibold text-foreground">
                                        Student Count Summary
                                    </h2>

                                    <p className="text-sm text-muted">
                                        {summaryRows.length} summary entries
                                    </p>
                                </div>

                                <ReportActions config={reportConfig} />
                            </div>

                            <DataTable
                                data={summaryRows}
                                columns={tableColumns}
                                rowKey="id"
                                loading={isSearching}
                                emptyMessage={
                                    students.length === 0
                                        ? "No students found for this academic year."
                                        : "No summary entries available."
                                }
                                pagination={{
                                    mode: "client",
                                    pageSize: 10,
                                }}
                            />
                        </div>
                    </div>
                )}
            </div>
        </Form>
    );
}
