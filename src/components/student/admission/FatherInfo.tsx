"use client";

import { FormField } from "@/components/form";

import type { StudentAdmissionFormValues } from "@/features/students/student.types";

export function FatherInfo() {
    return (
        <section className="space-y-5">
            <div>
                <h2 className="text-lg font-semibold">
                    Father`s Information
                </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                <FormField<StudentAdmissionFormValues>
                    name="fatherName"
                    label="Father's Name"

                    required
                />

                <FormField<StudentAdmissionFormValues>
                    name="fatherNid"
                    label="Father's NID"

                />

                <FormField<StudentAdmissionFormValues>
                    name="fatherOccupation"
                    label="Father's Occupation"

                />

                <FormField<StudentAdmissionFormValues>
                    name="fatherMobile"
                    label="Father's Mobile"

                    type="tel"
                    required
                />

                <FormField<StudentAdmissionFormValues>
                    name="fatherEmail"
                    label="Father's Email"

                    type="email"
                />

                <FormField<StudentAdmissionFormValues>
                    name="fatherAnnualIncome"
                    label="Father's Annual Income"

                    type="number"
                />
            </div>
        </section>
    );
}