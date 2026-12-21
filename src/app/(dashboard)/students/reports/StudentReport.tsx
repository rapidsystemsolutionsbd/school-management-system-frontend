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

import { getStudentDefaultValues } from "../registration/student.constants";
import { studentSchema } from "../registration/student.schema";
import { ReportActions } from "@/components/common/export/ReportActions";
import { ICreateBulkStudentRequest } from "../registration/student.types";
import { defaultPagination } from "../../configuration/year-setup/year-setup.constants";
import { useLazyGetFilterStudentsQuery } from "@/lib/api/studentApi";
import { IStudent } from "../excelInput/student.types";

// interface IStudentReport {
//     sl: string;
//     studentId: string;
//     name: string;
//     roll: string;
//     group: string;
//     fatherName: string;
//     motherName: string;
//     mobile: string;
//     gender: string;
//     religion: string;
// }


const studentColumns: ReportColumn<IStudent>[] = [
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
    const [page, setPage] = useState(defaultPagination.page);
    const [pageSize, setPageSize] = useState(defaultPagination.pageSize);

    const [getFilterStudents, { data: studentData, isFetching }] =
        useLazyGetFilterStudentsQuery();

    const [hasSearched, setHasSearched] = useState(false);

    const [selectedFilters, setSelectedFilters] = useState({
        year: "",
        type: "",
    });

    const form = useForm<ICreateBulkStudentRequest>({
        resolver: zodResolver(studentSchema) as Resolver<ICreateBulkStudentRequest>,
        defaultValues: getStudentDefaultValues(),
        mode: "onBlur",
    });

    const handleSearch = async (values: IStudentFilter) => {

        setPage(1);
        setHasSearched(true);

        try {
            await getFilterStudents({
                ...values,
                page: 1,
                pageSize,
            }).unwrap();
        } catch (error) {
            console.error("Failed to load students:", error);
            setHasSearched(false);
        }
    };

    const handlePageChange = (newPage: number) => {
        setPage(newPage);

        if (hasSearched) {
            getFilterStudents({
                ...selectedFilters,
                page: newPage,
                pageSize,
            });
        }
    };

    const handlePageSizeChange = (size: number) => {
        setPageSize(size);
        setPage(1);

        if (hasSearched) {
            getFilterStudents({
                ...selectedFilters,
                page: 1,
                pageSize: size,
            });
        }
    };

    const pagination = {
        ...(studentData?.pagination || defaultPagination),
        page,
        pageSize,
        onPageChange: handlePageChange,
        onPageSizeChange: handlePageSizeChange,
    };

    const reportConfig: ReportConfig<IStudent> = {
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
                value: studentData?.items.length || 0,
            },
            {
                label: "Date",
                value: new Date().toLocaleDateString(),
            },
        ],
        columns: studentColumns,
        data: studentData?.items || [],
    };

    // DataTable uses its own column type, so adapt the shared report columns.
    const tableColumns: TableColumn<IStudent>[] =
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
                    isSearching={isFetching}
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
                                    Total Students: {studentData?.items.length}
                                </p>
                            </div>

                            <ReportActions config={reportConfig} />
                        </div>

                        <DataTable
                            data={studentData?.items || []}
                            columns={tableColumns}
                            rowKey="id"
                            loading={isFetching}
                            emptyMessage="No students found for the selected filters."
                            pagination={pagination}
                        />
                    </div>
                )}
            </div>
        </Form>
    );
}
