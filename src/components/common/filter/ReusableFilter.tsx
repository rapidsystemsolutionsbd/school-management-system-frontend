
"use client";

import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Search } from "lucide-react";

import { FormSelect } from "@/components/form";
import { Button } from "@/components/common/buttons";
import GroupCheckboxDropdown from "@/components/form/GroupCheckboxDropdown";

import {
    academicYearOptions,
    classOptions,
    feeHeadOptions,
    feeSubHeadOptions,
    groupOptions,
    monthsOptions,
    sectionOptions,
    statusOptions,
    studentOptions,
} from "@/features/students/student.constants";

export interface IStudentFilter {
    year: string | string[];
    class: string | string[];
    section: string | string[];
    group: string | string[];
    status: string | string[];
    months: string | string[];
    feeHead: string | string[];
    feeSubHead: string | string[];
    students: string | string[];
}

type StudentFilterField = keyof IStudentFilter;
// ReusableFilter.tsx


const requiredMessages: Record<StudentFilterField, string> = {
    year: "Please select an academic year.",
    class: "Please select a class.",
    section: "Please select a section.",
    group: "Please select a group.",
    status: "Please select a status.",
    months: "Please select at least one month.",
    feeHead: "Please select a fee head.",
    feeSubHead: "Please select a fee sub head.",
    students: "Please select at least one student.",
};

const createFilterSchema = (
    fields: StudentFilterField[],
    multiple: StudentFilterField[]
) => {
    const createFieldSchema = (field: StudentFilterField) => {
        const isRequired = fields.includes(field);

        if (multiple.includes(field)) {
            const schema = z.array(z.string());

            return isRequired
                ? schema.min(1, requiredMessages[field])
                : schema;
        }

        const schema = z.string();

        return isRequired
            ? schema.min(1, requiredMessages[field])
            : schema;
    };

    return z.object({
        year: createFieldSchema("year"),
        class: createFieldSchema("class"),
        section: createFieldSchema("section"),
        group: createFieldSchema("group"),
        status: createFieldSchema("status"),
        months: createFieldSchema("months"),
        feeHead: createFieldSchema("feeHead"),
        feeSubHead: createFieldSchema("feeSubHead"),
        students: createFieldSchema("students"),
    });
};



interface IFilterOption {
    name: string;
    id: string;
}

interface ReusableFilterProps {
    fields: StudentFilterField[];
    multiple?: StudentFilterField[];
    onSearch: (values: IStudentFilter) => void | Promise<void>;
    isSearching?: boolean;
}

const filterConfig: Record<
    StudentFilterField,
    {
        label: string;
        options: IFilterOption[];
        placeholder: string;
    }
> = {
    year: {
        label: "Academic Year",
        options: academicYearOptions,
        placeholder: "Select Year",
    },
    class: {
        label: "Class",
        options: classOptions,
        placeholder: "Select Class",
    },
    section: {
        label: "Section",
        options: sectionOptions,
        placeholder: "Select Section",
    },
    group: {
        label: "Group",
        options: groupOptions,
        placeholder: "Select Group",
    },
    status: {
        label: "Status",
        options: statusOptions,
        placeholder: "Select Status",
    },
    months: {
        label: "Months",
        options: monthsOptions,
        placeholder: "Select Months",
    },
    feeHead: {
        label: "Fee Head",
        options: feeHeadOptions,
        placeholder: "Select Fee Head",
    },
    feeSubHead: {
        label: "Fee Sub Head",
        options: feeSubHeadOptions,
        placeholder: "Select Fee Sub Head",
    },
    students: {
        label: "Students",
        options: studentOptions, // This will be populated dynamically based on the selected filters
        placeholder: "Select Students",
    },
};

export function ReusableFilter({
    fields,
    multiple = [],
    onSearch,
    isSearching = false,
}: ReusableFilterProps) {

    const dynamicFilterSchema = React.useMemo(
        () => createFilterSchema(fields, multiple),
        [fields, multiple]
    );

    type FilterFormValues = z.infer<typeof dynamicFilterSchema>;

    const defaultValues = React.useMemo<FilterFormValues>(
        () => ({
            year: multiple.includes("year") ? [] : "",
            class: multiple.includes("class") ? [] : "",
            section: multiple.includes("section") ? [] : "",
            group: multiple.includes("group") ? [] : "",
            status: multiple.includes("status") ? [] : "",
            months: multiple.includes("months") ? [] : "",
            feeHead: multiple.includes("feeHead") ? [] : "",
            feeSubHead: multiple.includes("feeSubHead") ? [] : "",
            students: multiple.includes("students") ? [] : "",
        }),
        [multiple]
    );



    const form = useForm<FilterFormValues>({
        resolver: zodResolver(dynamicFilterSchema),
        defaultValues,
        mode: "onSubmit",
    });


    const handleSearch = async () => {
        const isValid = await form.trigger(fields);

        if (!isValid) return;

        await onSearch(form.getValues() as IStudentFilter);
    };

    return (
        <FormProvider {...form}>
            <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
                <div
                    className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-[repeat(var(--filter-columns),minmax(0,1fr))]"
                    style={{
                        "--filter-columns": fields.length + 1,
                    } as React.CSSProperties}
                >
                    {fields.map((field) => {
                        const config = filterConfig[field];

                        if (multiple.includes(field)) {
                            return (
                                <GroupCheckboxDropdown<IStudentFilter>
                                    key={field}
                                    name={field}
                                    title={config.label}
                                    activeOptions={config.options}
                                    placeholder={config.placeholder}
                                    required
                                />
                            );
                        }

                        return (
                            <FormSelect<IStudentFilter>
                                key={field}
                                name={field}
                                label={config.label}
                                options={config.options}
                                placeholder={config.placeholder}
                            />
                        );
                    })}

                    <Button
                        type="search"
                        onClick={handleSearch}
                        disabled={isSearching}
                        className="w-full"
                    >
                        <Search className="size-4" />
                        {isSearching ? "Searching..." : "Search"}
                    </Button>
                </div>
            </div>
        </FormProvider>
    );
}
