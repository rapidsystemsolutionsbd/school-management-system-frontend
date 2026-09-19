"use client";

import {
    FormField,
    FormSelect,
} from "@/components/form";

import {
    guardianTypeOptions,
    relationshipOptions,
} from "@/features/students/student.constants";

import type { StudentAdmissionFormValues } from "@/features/students/student.types";

export function GuardianInfo() {
    return (
        <section className="space-y-5">
            <div>
                <h2 className="text-lg font-semibold">
                    Guardian Information
                </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                <FormSelect<StudentAdmissionFormValues>
                    name="guardianType"
                    label="Guardian Type"
                    options={guardianTypeOptions}
                    required
                />

                <FormField<StudentAdmissionFormValues>
                    name="guardianName"
                    label="Guardian Name"

                    required
                />

                <FormSelect<StudentAdmissionFormValues>
                    name="guardianRelationship"
                    label="Relationship"
                    options={relationshipOptions}
                    required
                />

                <FormField<StudentAdmissionFormValues>
                    name="guardianMobile"
                    label="Mobile"

                    type="tel"
                    required
                />

                <FormField<StudentAdmissionFormValues>
                    name="guardianNid"
                    label="NID"

                />

                <FormField<StudentAdmissionFormValues>
                    name="guardianOccupation"
                    label="Occupation"

                />
            </div>
        </section>
    );
}