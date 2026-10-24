"use client";

import * as React from "react";
import {
    FormProvider,
    useForm,
} from "react-hook-form";

import { Search } from "lucide-react";
import { FormSelect } from "@/components/form";
import { Button } from "@/components/common/buttons";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { academicYearOptions, classOptions, groupOptions, sectionOptions } from "@/features/students/student.constants";

export interface IStudentFilter {
    year: string;
    class: string;
    section: string;
    group: string;
    status: "" | "active" | "inactive";
}

type StudentFilterField = keyof IStudentFilter;

interface ReusableFilterProps {
    fields: StudentFilterField[];
    onSearch: (values: IStudentFilter) => void | Promise<void>;
    isSearching?: boolean;
}

export function ReusableFilter({
    fields,
    onSearch,
    isSearching = false,
}: ReusableFilterProps) {

    const fieldsLength = fields.length
    const dynamicFilterSchema = React.useMemo(
        () =>
            z.object({
                year: fields.includes("year")
                    ? z.string().min(1, "Please select an academic year.")
                    : z.string(),
                class: fields.includes("class")
                    ? z.string().min(1, "Please select a class.")
                    : z.string(),
                section: fields.includes("section")
                    ? z.string().min(1, "Please select a section.")
                    : z.string(),
                group: fields.includes("group")
                    ? z.string().min(1, "Please select a group.")
                    : z.string(),
                status: fields.includes("status")
                    ? z.enum(["active", "inactive"], {
                        message: "Please select status.",
                    })
                    : z.union([z.literal(""), z.enum(["active", "inactive"])]),

            }),
        [fields]
    );

    const form = useForm<IStudentFilter>({
        resolver: zodResolver(dynamicFilterSchema),
        defaultValues: {
            year: "",
            class: "",
            section: "",
            group: "",
            status: ""
        },
        mode: "onSubmit",
    });
    const filterConfig = {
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
            options: [
                { name: "Active", id: "active" },
                { name: "Inactive", id: "inactive" },
            ],
            placeholder: "Select Status",
        },
    };
    const handleSearch = async () => {
        const isValid = await form.trigger(fields);

        if (!isValid) return;

        await onSearch(form.getValues());
    };

    return (
        <FormProvider {...form}>
            <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
                <div
                    className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-[repeat(var(--filter-columns),minmax(0,1fr))]"
                    style={{
                        "--filter-columns": fieldsLength + 1,
                    } as React.CSSProperties}
                >                    {fields.map((field) => (
                    <FormSelect<IStudentFilter>
                        key={field}
                        name={field}
                        label={filterConfig[field].label}
                        options={filterConfig[field].options}
                        placeholder={filterConfig[field].placeholder}
                    />
                ))}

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