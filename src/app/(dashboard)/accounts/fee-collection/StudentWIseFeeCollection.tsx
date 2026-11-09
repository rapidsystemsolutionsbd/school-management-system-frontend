
"use client";

import { FormProvider, useForm } from "react-hook-form";
import { Search } from "lucide-react";

import { Button } from "@/components/common/buttons";
import { FormField } from "@/components/form";
import { FeeCollection } from "./FeeCollection";
import { useState } from "react";

interface IStudentFeeSearch {
    studentId: string;
}

export function StudentWIseFeeCollection() {
    const [isSearching, setIsSearching] = useState(false);
    const [hasSearched, setHasSearched] = useState(false);

    const form = useForm<IStudentFeeSearch>({
        defaultValues: {
            studentId: "",
        },
    });

    const handleSearch = async (values: IStudentFeeSearch) => {
        if (!values.studentId.trim()) return;

        try {
            setIsSearching(true);

            console.log("Student ID:", values.studentId);

            // TODO: API call

            setHasSearched(true);
        } catch (error) {
            console.error("Student search failed:", error);
        } finally {
            setIsSearching(false);
        }
    };

    return (
        <div>
            <FormProvider {...form}>
                <form
                    onSubmit={(e) => e.preventDefault()}
                    className="rounded-xl border border-border bg-card p-4 shadow-sm"
                >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:items-end">
                        <FormField<IStudentFeeSearch>
                            name="studentId"
                            label="Student ID"
                            placeholder="Enter Student ID"
                            required
                        />

                        <Button
                            type="search"
                            disabled={isSearching}
                            onClick={form.handleSubmit(handleSearch)}
                            className="w-full -translate-y-1 active:translate-y-0 transition-transform"
                        >
                            <Search className="size-4" />
                            {isSearching ? "Searching..." : "Search"}
                        </Button>
                    </div>
                </form>
            </FormProvider>

            {hasSearched && (
                <div className="mt-4">
                    <FeeCollection />
                </div>
            )}
        </div>
    );
}
