"use client";

import { FormField, FormSelect } from "@/components/form";



import { IStudent } from "./student.type";
import { useSetupOptions } from "@/hooks/useSetupOptions";

export function ClassInfo() {
    const {
        classes,
        sections,
        versions,
        shifts,
        groups,
    } = useSetupOptions()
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
                    options={versions}
                    required
                />

                <FormSelect<IStudent>
                    name="shift"
                    label="Shift"
                    options={shifts}
                    required
                />
                <FormSelect<IStudent>
                    name="class"
                    label="Class"
                    options={classes}
                    required
                />

                <FormSelect<IStudent>
                    name="section"
                    label="Section"
                    options={sections}
                    required
                />


                <FormSelect<IStudent>
                    name="group"
                    label="Group"
                    options={groups}
                />
            </div>
        </section>
    );
}