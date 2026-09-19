"use client";

import {
    FormField,
    FormSelect,
} from "@/components/form";

import {
    academicYearOptions,
    classOptions,
    previousClassOptions,
} from "@/features/students/student.constants";

import type { StudentAdmissionFormValues } from "@/features/students/student.types";

export function AcademicInfo() {
    return (
        <section className="space-y-5">
            <div>
                <h2 className="text-lg font-semibold">
                    Academic Information
                </h2>

                <p className="text-sm text-muted-foreground">
                    Provide the student`s academic information.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                <FormSelect<StudentAdmissionFormValues>
                    name="academicYear"
                    label="Academic Year"
                    options={academicYearOptions}
                    required
                />

                <FormSelect<StudentAdmissionFormValues>
                    name="class"
                    label="Class"
                    options={classOptions}
                    required
                />

                <FormSelect<StudentAdmissionFormValues>
                    name="previousClass"
                    label="Previous Class"
                    options={previousClassOptions}
                />

                <div className="md:col-span-2 lg:col-span-3">
                    <FormField<StudentAdmissionFormValues>
                        name="previousSchool"
                        label="Previous School"
                    />
                </div>
            </div>
        </section>
    );
}