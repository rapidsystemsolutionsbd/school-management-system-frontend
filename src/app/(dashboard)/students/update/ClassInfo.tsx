"use client";

import { FormField, FormSelect } from "@/components/form";

import {
    classOptions,
    sectionOptions,
    versionOptions,
    shiftOptions,
    groupOptions,
} from "@/features/students/student.constants";

import { IStudent } from "./student.type";

export function ClassInfo() {
    return (
        <section className="space-y-5">
            <div>
                <h2 className="text-lg font-semibold">
                    Academic Information
                </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">

                <FormField<IStudent>
                    name="roll"
                    label="Roll Number"
                    required
                />
                <FormSelect<IStudent>
                    name="version"
                    label="Version"
                    options={versionOptions}
                    required
                />

                <FormSelect<IStudent>
                    name="shift"
                    label="Shift"
                    options={shiftOptions}
                    required
                />
                <FormSelect<IStudent>
                    name="class"
                    label="Class"
                    options={classOptions}
                    required
                />

                <FormSelect<IStudent>
                    name="section"
                    label="Section"
                    options={sectionOptions}
                    required
                />


                <FormSelect<IStudent>
                    name="group"
                    label="Group"
                    options={groupOptions}
                />
            </div>
        </section>
    );
}