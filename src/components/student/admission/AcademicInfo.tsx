"use client";

import { ISetupOption } from "@/app/(dashboard)/configuration/class-config/class-configuration.types";
import { FormField, FormSelect } from "@/components/form";

import type { StudentAdmissionFormValues } from "@/features/students/student.types";
import { useGetAllPublicClassesQuery } from "@/lib/api/admissionApi";

export function AcademicInfo() {
    const academicYear = [{ name: "2021", id: "df3e2792-6707-48fb-b96d-c43661f4af49" }]
    const { data: classData } = useGetAllPublicClassesQuery()
    const classes: ISetupOption[] = (classData ?? []).map(
        ({ id, className }) => ({
            id,
            name: className,
        })
    );
    return (
        <section className="space-y-5">
            <div>
                <h2 className="text-lg font-semibold">Academic Information</h2>

            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                <FormSelect<StudentAdmissionFormValues> name="academicYearId" label="Academic Year" options={academicYear} required disabled />

                <FormSelect<StudentAdmissionFormValues> name="class" label="Class" options={classes} required />

                <FormField<StudentAdmissionFormValues> name="previousClass" label="Previous Class" />

                <div className="md:col-span-2 lg:col-span-3">
                    <FormField<StudentAdmissionFormValues> name="previousSchool" label="Previous School Name" />
                </div>
            </div>
        </section>
    );
}
