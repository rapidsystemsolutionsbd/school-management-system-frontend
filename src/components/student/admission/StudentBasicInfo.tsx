"use client";

import { FormField, FormSelect } from "@/components/form";

import { bloodGroups, genderOptions, religionOptions } from "@/features/students/student.constants";

import type { StudentAdmissionFormValues } from "@/features/students/student.types";

export function StudentBasicInfo({ isEdit = false }: { isEdit?: boolean }) {
    return (
        <section className="space-y-5">
            <div>
                <h2 className="text-lg font-semibold">Student Information</h2>

            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">


                <FormField<StudentAdmissionFormValues> name="name" label="Student Name (English)" required />

                <FormField<StudentAdmissionFormValues> name="dob" label="Date of Birth" type="date" required disabled={isEdit} />

                <FormSelect<StudentAdmissionFormValues> name="gender" label="Gender" options={genderOptions} required />

                <FormSelect<StudentAdmissionFormValues> name="bloodGroup" label="Blood Group" options={bloodGroups} />

                <FormSelect<StudentAdmissionFormValues> name="religion" label="Religion" options={religionOptions} />

                <FormField<StudentAdmissionFormValues>
                    name="brn"
                    label="Birth Registration No."
                    disabled={isEdit}
                    maxLength={17}
                    required
                />

                <FormField<StudentAdmissionFormValues> name="disabilityOrSpecialNeeds" label="Disability / Special Needs" />
            </div>
        </section>
    );
}
