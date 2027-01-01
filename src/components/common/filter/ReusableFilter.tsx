
"use client";

import * as React from "react";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Search } from "lucide-react";

import { FormSelect } from "@/components/form";
import { Button } from "@/components/common/buttons";
import GroupCheckboxDropdown from "@/components/form/GroupCheckboxDropdown";

import {
    monthsOptions,
    statusOptions,
    studentOptions,
} from "@/features/students/student.constants";

import { useSetupOptions } from "@/hooks/useSetupOptions";

export interface IStudentFilter {
    year: string | string[];
    version: string | string[];
    shift: string | string[];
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

interface IFilterOption {
    name: string;
    id: string;
}

interface ReusableFilterProps {
    fields: StudentFilterField[];
    optional?: StudentFilterField[];
    multiple?: StudentFilterField[];
    onSearch: (values: IStudentFilter) => void | Promise<void>;
    isSearching?: boolean;
}

const requiredMessages: Record<StudentFilterField, string> = {
    year: "Please select an academic year.",
    version: "Please select a Version",
    shift: "Please select a Shift",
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
    multiple: StudentFilterField[],
    optional: StudentFilterField[],
) => {
    const createFieldSchema = (field: StudentFilterField) => {
        const isRequired = fields.includes(field) && !optional.includes(field);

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
        version: createFieldSchema("version"),
        shift: createFieldSchema("shift"),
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

const filterLabels: Record<
    StudentFilterField,
    { label: string; placeholder: string }
> = {
    year: {
        label: "Academic Year",
        placeholder: "Select Year",
    },
    version: {
        label: "Version",
        placeholder: "Select Version",
    },
    shift: {
        label: "Shift",
        placeholder: "Select Shift",
    },
    class: {
        label: "Class",
        placeholder: "Select Class",
    },
    section: {
        label: "Section",
        placeholder: "Select Section",
    },
    group: {
        label: "Group",
        placeholder: "Select Group",
    },
    status: {
        label: "Status",
        placeholder: "Select Status",
    },
    months: {
        label: "Months",
        placeholder: "Select Months",
    },
    feeHead: {
        label: "Fee Head",
        placeholder: "Select Fee Head",
    },
    feeSubHead: {
        label: "Fee Sub Head",
        placeholder: "Select Fee Sub Head",
    },
    students: {
        label: "Students",
        placeholder: "Select Students",
    },
};

export function ReusableFilter({
    fields,
    multiple = [],
    optional = [],
    onSearch,
    isSearching = false,
}: ReusableFilterProps) {

    const dynamicFilterSchema = React.useMemo(
        () => createFilterSchema(fields, multiple, optional),
        [fields, multiple, optional]
    );

    const { academicYears, feeHeadOptions, feeSubHeadOptions, classes, sections, groups, versions, shifts, sectionConfig, groupConfig } = useSetupOptions()

    type FilterFormValues = z.infer<typeof dynamicFilterSchema>;



    const defaultValues = React.useMemo<FilterFormValues>(
        () => ({
            year: multiple.includes("year") ? [] : "",
            version: multiple.includes("version") ? [] : "",
            shift: multiple.includes("shift") ? [] : "",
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

    const selectedClass = useWatch({
        control: form.control,
        name: "class",
    });

    const classId = typeof selectedClass === "string" ? selectedClass : "";

    // Sections belonging to selected class
    const sectionOptions: IFilterOption[] = sectionConfig
        .filter((item) => item.class === classId)
        .map(({ id, name }) => ({
            id,
            name,
        }));

    // Groups belonging to selected class
    const groupOptions: IFilterOption[] = groupConfig
        .filter((item) => item.class === classId)
        .map(({ id, name }) => ({
            id,
            name,
        }));
    const optionsMap: Record<StudentFilterField, IFilterOption[]> = {
        year: academicYears,
        version: versions,
        shift: shifts,
        class: classes,
        section: sectionOptions,
        group: groupOptions,
        status: statusOptions,
        months: monthsOptions,
        feeHead: feeHeadOptions,
        feeSubHead: feeSubHeadOptions,
        students: studentOptions,
    };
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
                    style={
                        {
                            "--filter-columns": fields.length + 1,
                        } as React.CSSProperties
                    }
                >
                    {fields.map((field) => {
                        const config = filterLabels[field];
                        const options = optionsMap[field];
                        const isRequired = fields.includes(field);

                        if (multiple.includes(field)) {
                            return (
                                <GroupCheckboxDropdown<IStudentFilter>
                                    key={field}
                                    name={field}
                                    title={config.label}
                                    activeOptions={options}
                                    placeholder={config.placeholder}
                                    required={isRequired}
                                />
                            );
                        }

                        return (
                            <FormSelect<IStudentFilter>
                                key={field}
                                name={field}
                                label={config.label}
                                options={options}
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
