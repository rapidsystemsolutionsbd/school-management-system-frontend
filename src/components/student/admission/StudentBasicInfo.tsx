"use client";

import {
    FormField,
    FormSelect,
} from "@/components/form";

import {
    bloodGroupOptions,
    genderOptions,
    religionOptions,
} from "@/features/students/student.constants";

import type { StudentAdmissionFormValues } from "@/features/students/student.types";

export function StudentBasicInfo() {
    return (
        <section className="space-y-5">
            <div>
                <h2 className="text-lg font-semibold">
                    Student Information
                </h2>

                <p className="text-sm text-muted-foreground">
                    Enter the student`s basic information.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                <FormField<StudentAdmissionFormValues>
                    name="admissionNo"
                    label="Admission No."
                    disabled
                />

                <FormField<StudentAdmissionFormValues>
                    name="studentId"
                    label="Student ID"
                    disabled
                />

                <FormField<StudentAdmissionFormValues>
                    name="studentName"
                    label="Student Name (English)"
                    required
                />

                <FormField<StudentAdmissionFormValues>
                    name="dateOfBirth"
                    label="Date of Birth"
                    type="date"
                    required
                />

                <FormSelect<StudentAdmissionFormValues>
                    name="gender"
                    label="Gender"
                    options={genderOptions}
                    required
                />

                <FormSelect<StudentAdmissionFormValues>
                    name="bloodGroup"
                    label="Blood Group"
                    options={bloodGroupOptions}
                />

                <FormSelect<StudentAdmissionFormValues>
                    name="religion"
                    label="Religion"
                    options={religionOptions}
                />

                <FormField<StudentAdmissionFormValues>
                    name="birthRegistrationNo"
                    label="Birth Registration No."

                    maxLength={17}
                    required
                />

                <FormField<StudentAdmissionFormValues>
                    name="disabilityOrSpecialNeeds"
                    label="Disability / Special Needs"

                />
            </div>
        </section>
    );
}