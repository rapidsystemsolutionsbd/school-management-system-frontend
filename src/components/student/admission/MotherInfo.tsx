"use client";

import { FormField } from "@/components/form";

import type { StudentAdmissionFormValues } from "@/features/students/student.types";

export function MotherInfo() {
    return (
        <section className="space-y-5">
            <div>
                <h2 className="text-lg font-semibold">
                    Mother`s Information
                </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                <FormField<StudentAdmissionFormValues>
                    name="motherName"
                    label="Mother's Name"

                    required
                />

                <FormField<StudentAdmissionFormValues>
                    name="motherNid"
                    label="Mother's NID"

                />

                <FormField<StudentAdmissionFormValues>
                    name="motherOccupation"
                    label="Mother's Occupation"

                />

                <FormField<StudentAdmissionFormValues>
                    name="motherMobile"
                    label="Mother's Mobile"

                    type="tel"
                    required
                />

                <FormField<StudentAdmissionFormValues>
                    name="motherEmail"
                    label="Mother's Email"

                    type="email"
                />
            </div>
        </section>
    );
}