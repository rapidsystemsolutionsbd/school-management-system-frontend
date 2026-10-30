"use client";

import { useState } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Form } from "@/components/form";
import { IStudentFilter, ReusableFilter } from "@/components/common/filter/ReusableFilter";
import {
    DataTable,
    type TableColumn,
} from "@/components/common/tables";

import type { ReportConfig, ReportColumn } from "./report.types";

import type { IStudentForm } from "../registration/student.types";
import { getStudentDefaultValues } from "../registration/student.constants";
import { studentSchema } from "../registration/student.schema";
import { ReportActions } from "@/components/common/export/ReportActions";

interface IStudentReport {
    sl: string;
    studentId: string;
    name: string;
    roll: string;
    group: string;
    fatherName: string;
    motherName: string;
    mobile: string;
    gender: string;
    religion: string;
}

const demoStudents: IStudentReport[] = [
    {
        sl: "student-001",
        studentId: "2026-001",
        name: "Rahim Ahmed",
        roll: "1",
        group: "science",
        fatherName: "Karim Ahmed",
        motherName: "Fatema Begum",
        mobile: "01700000001",
        gender: "male",
        religion: "islam",
    },
    {
        sl: "student-002",
        studentId: "2026-002",
        name: "Nusrat Jahan",
        roll: "2",
        group: "science",
        fatherName: "Abdul Hakim",
        motherName: "Salma Begum",
        mobile: "01700000002",
        gender: "female",
        religion: "islam",
    },
    {
        sl: "student-003",
        studentId: "2026-003",
        name: "Sabbir Hossain",
        roll: "3",
        group: "science",
        fatherName: "Jamal Hossain",
        motherName: "Rokeya Begum",
        mobile: "01700000003",
        gender: "male",
        religion: "islam",
    },
    {
        sl: "student-004",
        studentId: "2026-004",
        name: "Priya Akter",
        roll: "4",
        group: "science",
        fatherName: "Bimal Chandra",
        motherName: "Mita Rani",
        mobile: "01700000004",
        gender: "female",
        religion: "hinduism",
    },
];

const studentColumns: ReportColumn<IStudentReport>[] = [
    {
        key: "sl",
        header: "Sl",
        width: 8,
        format: () => {
            // Serial number is generated from the current report row.
            return "";
        },
    },
    { key: "studentId", header: "Student ID", width: 18 },
    { key: "name", header: "Student Name", width: 25 },
    { key: "roll", header: "Roll", width: 8 },
    {
        key: "group",
        header: "Group",
        width: 18,
        format: (value) => capitalize(value),
    },
    { key: "fatherName", header: "Father Name", width: 25 },
    { key: "motherName", header: "Mother Name", width: 25 },
    { key: "mobile", header: "Mobile No.", width: 18 },
    {
        key: "gender",
        header: "Gender",
        width: 12,
        format: (value) => capitalize(value),
    },
    {
        key: "religion",
        header: "Religion",
        width: 14,
        format: (value) => capitalize(value),
    },
];

export function capitalize(value: unknown): string {
    return String(value ?? "-").replace(/\b\w/g, (char) =>
        char.toUpperCase()
    );
}

interface StudentReportProps {
    type: "class" | "section";
}

export default function StudentReport({
    type,
}: StudentReportProps) {
    const [students, setStudents] = useState<IStudentReport[]>([]);
    const [hasSearched, setHasSearched] = useState(false);
    const [isSearching, setIsSearching] = useState(false);

    const [selectedFilters, setSelectedFilters] = useState({
        year: "",
        type: "",
    });

    const form = useForm<IStudentForm>({
        resolver: zodResolver(studentSchema) as Resolver<IStudentForm>,
        defaultValues: getStudentDefaultValues(),
        mode: "onBlur",
    });

    const handleSearch = async (values: IStudentFilter) => {
        setIsSearching(true);
        setHasSearched(false);

        try {
            const selectedValue = values[type];

            setSelectedFilters({
                year: values.year as string,
                type: selectedValue as string,
            });
            // Replace with API results when the endpoint is ready.
            setStudents(demoStudents);
            setHasSearched(true);
        } catch (error) {
            console.error("Failed to load students:", error);
            setStudents([]);
            setHasSearched(false);
        } finally {
            setIsSearching(false);
        }
    };

    const reportConfig: ReportConfig<IStudentReport> = {
        title: `${capitalize(type)}-wise Student Report`,
        fileName: `${capitalize(type)}-wise-students-${selectedFilters.year || "year"}-${selectedFilters.type || type}`,

        schoolName: "Central Coronation High School",
        schoolAddress: "Duptara, Araihazar, Narayanganj",
        logoUrl: "/logo.jpg",
        footerText: "School Management System",
        metadata: [
            {
                label: "Academic Year",
                value: selectedFilters.year || "-",
            },
            {
                label: capitalize(type),
                value: selectedFilters.type || "-",
            },
            {
                label: "Total Students",
                value: students.length,
            },
            {
                label: "Date",
                value: new Date().toLocaleDateString(),
            },
        ],
        columns: studentColumns,
        data: students,
    };

    // DataTable uses its own column type, so adapt the shared report columns.
    const tableColumns: TableColumn<IStudentReport>[] =
        studentColumns.map((column) => ({
            key: column.key,
            header: column.header,
            className: "whitespace-nowrap",
            render: (value, row, index) => {
                if (column.key === "sl") {
                    return index + 1;
                }

                if (column.format) {
                    return column.format(value, row);
                }

                return String(value ?? "-");
            },
        }));

    return (
        <Form form={form} onSubmit={() => undefined}>
            <div className="w-full space-y-5">
                <ReusableFilter
                    fields={["year", type]}
                    onSearch={handleSearch}
                    isSearching={isSearching}
                />

                {hasSearched && (
                    <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h2 className="text-lg font-semibold text-foreground">
                                    {type}-wise Students
                                </h2>

                                <p className="text-sm text-muted">
                                    Academic Year: {selectedFilters.year || "-"}
                                    {" · "}
                                    {type}: {selectedFilters.type || "-"}
                                    {" · "}
                                    Total Students: {students.length}
                                </p>
                            </div>

                            <ReportActions config={reportConfig} />
                        </div>

                        <DataTable
                            data={students}
                            columns={tableColumns}
                            rowKey="sl"
                            loading={isSearching}
                            emptyMessage="No students found for the selected filters."
                            pagination={{
                                mode: "client",
                                pageSize: 10,
                            }}
                        />
                    </div>
                )}
            </div>
        </Form>
    );
}
