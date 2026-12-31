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

import type { ReportColumn } from "./report.types";

import { getStudentDefaultValues } from "../registration/student.constants";
import { studentSchema } from "../registration/student.schema";
import { ReportActions } from "@/components/common/export/ReportActions";
import { ICreateBulkStudentRequest } from "../registration/student.types";
import { defaultPagination } from "../../configuration/year-setup/year-setup.constants";
import { useGetAllStudentsQuery } from "@/lib/api/studentApi";
import { IStudent } from "../update/student.type";
import { useSetupOptions } from "@/hooks/useSetupOptions";

export interface IFilter {
    academicYear: string;
    version: string;
    shift: string;
    class: string;
    section: string;
    group: string
}
export interface ISearchItemId {
    academicYearId: string;
    versionId: string;
    shiftId: string;
    classId: string;
    sectionId: string;
    groupId: string;
}

const studentColumns: ReportColumn<IStudent>[] = [
    {
        key: "sl",
        header: "Sl",
        width: 8,
        // format: () => {
        //     return "";
        // },
    },
    { key: "studentId", header: "Student ID", width: 18 },
    { key: "name", header: "Student Name", width: 25 },
    { key: "roll", header: "Roll", width: 8 },
    {
        key: "groupName",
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
    {
        key: "bloodGroup",
        header: "Blood Group",
        width: 14,
        format: (value) => capitalize(value),
    },
    {
        key: "dateOfBirth",
        header: "DOB",
        width: 14,
        format: (value) => capitalize(value),
    },
];

export function capitalize(value: unknown): string {
    return String(value ?? "-").replace(/\b\w/g, (char) =>
        char.toUpperCase()
    );
}



export default function StudentReport() {
    const [page, setPage] = useState(defaultPagination.page);
    const [pageSize, setPageSize] = useState(defaultPagination.pageSize);

    const { academicYears,
        versions,
        shifts,
        classes,
        sections,
        groups, } = useSetupOptions();

    const [hasSearched, setHasSearched] = useState(false);

    const [selectedFilters, setSelectedFilters] = useState<IFilter>({
        academicYear: "All",
        version: "All",
        shift: "All",
        class: "All",
        section: "All",
        group: "All",
    });
    const [selectedFilterId, setSelectedFilterId] = useState<ISearchItemId>({
        academicYearId: "",
        versionId: "",
        shiftId: "",
        classId: "",
        sectionId: "",
        groupId: "",
    })


    const filters = Object.entries(selectedFilterId).map(([key, value]) => ({
        key,
        value,
    }));

    const {
        data: studentData,
        isFetching,
    } = useGetAllStudentsQuery(
        {
            filters,
            page,
            pageSize,
        },
        {
            skip: !hasSearched,
        }
    );

    console.log({ studentData })
    const form = useForm<ICreateBulkStudentRequest>({
        resolver: zodResolver(studentSchema) as Resolver<ICreateBulkStudentRequest>,
        defaultValues: getStudentDefaultValues(),
        mode: "onBlur",
    });

    const handleSearch = async (values: IStudentFilter) => {
        const searchItemId = {
            academicYearId: values.year as string,
            versionId: values.version as string,
            shiftId: values.shift as string,
            classId: values.class as string,
            sectionId: values.section as string,
            groupId: values.group as string,
        }
        const searchItemValue = {
            academicYear: academicYears.find((item) => item.id === values.year)?.name ?? "-",
            version: versions.find((item) => item.id === values.version)?.name ?? "All",
            shift: shifts.find((item) => item.id === values.shift)?.name ?? "All",
            class: classes.find((item) => item.id === values.class)?.name ?? "All",
            section: sections.find((item) => item.id === values.section)?.name ?? "All",
            group: groups.find((item) => item.id === values.group)?.name ?? "All",
        }

        setPage(1);
        setPageSize(defaultPagination.pageSize);

        setSelectedFilters(searchItemValue);
        setSelectedFilterId(searchItemId);
        setHasSearched(true);
    };


    const pagination = {
        ...(studentData?.pagination || defaultPagination),
        page,
        pageSize,
        onPageChange: setPage,
        onPageSizeChange: (size: number) => {
            setPageSize(size);
            setPage(1);
        },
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
                    fields={["year", "version", "shift", "class", "section", "group"]}
                    optional={["version", "shift", "class", "section", "group"]}
                    // fields={["year", type]}
                    onSearch={handleSearch}
                    isSearching={isFetching}
                />

                {hasSearched && (
                    <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <ReportActions selectedFilterId={selectedFilterId} selectedFilterValue={selectedFilters} studentColumns={studentColumns} />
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
