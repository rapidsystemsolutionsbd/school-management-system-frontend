"use client";

import { useEffect } from "react";

import { useFieldArray, useForm, useFormContext, useWatch } from "react-hook-form";

import { CalendarDays, GraduationCap, Hash, Save, Settings2, Users } from "lucide-react";

import { Button } from "@/components/common/buttons";

import { Form, FormCheckbox, FormField, FormSelect } from "@/components/form";

type SectionGender = "male" | "female";

type StudentSelection = "all" | "passed" | "fixed";

type SectionAllocation = "fixed" | "average";

type RollPattern = "continuous" | "restart" | "continuous-by-gender";

interface AdmissionSection {
    // Section name comes from the server and is displayed read-only.

    name: string;

    gender: SectionGender;

    capacity: string;
}

interface AdmissionConfigForm {
    academicYear: string;

    formStartDate: string;

    formEndDate: string;

    hasAdmissionTest: boolean;

    totalMarks: string;

    passMarks: string;

    studentSelection: StudentSelection;

    sectionAssignment: "gender" | "both";

    sections: AdmissionSection[];

    sectionAllocation: SectionAllocation;

    rollPattern: RollPattern;
}

// Replace this sample array with the section names returned by your RTK Query endpoint.

// For example: const sectionNamesFromServer = sectionsResponse.data.map((section) => section.name);

const sectionNamesFromServer = ["Doyel", "Payra", "Tiya", "Moyna"];

const defaultValues: AdmissionConfigForm = {
    academicYear: "2027",

    formStartDate: "",

    formEndDate: "",

    hasAdmissionTest: true,

    totalMarks: "100",

    passMarks: "40",

    studentSelection: "passed",

    sectionAssignment: "gender",

    sections: sectionNamesFromServer.map((name, index) => ({
        name,

        // Example defaults only; use the gender returned by your API if available.

        gender: index < 2 ? "male" : "female",

        capacity: "70",
    })),

    sectionAllocation: "average",

    rollPattern: "continuous",
};

const cardClass = "overflow-hidden rounded-xl border border-border bg-card";

const contentClass = "grid gap-5 p-5 sm:grid-cols-2 lg:grid-cols-3";

const studentSelectionOptions = [
    { label: "All applicants", value: "all" },

    { label: "Passed applicants only", value: "passed" },

    { label: "Fixed number of students", value: "fixed" },
];

function SectionHeader({
    icon: Icon,

    title,

    description,
}: {
    icon: typeof Settings2;

    title: string;

    description: string;
}) {
    return (
        <div className="border-border flex items-center gap-3 border-b px-5 py-4">
            <div className="bg-primary/10 text-primary rounded-lg p-2">
                <Icon size={19} />
            </div>

            <div>
                <h2 className="text-foreground font-semibold">{title}</h2>

                <p className="text-muted mt-0.5 text-sm">{description}</p>
            </div>
        </div>
    );
}

export default function AdmissionConfigurationPage() {
    const form = useForm<AdmissionConfigForm>({ defaultValues, mode: "onSubmit" });

    const { control, setValue, setError, clearErrors } = form;

    const [formStartDate, formEndDate, hasAdmissionTest, totalMarks, passMarks, studentSelection, sectionAssignment, sectionAllocation, rollPattern] = useWatch({
        control,

        name: ["formStartDate", "formEndDate", "hasAdmissionTest", "totalMarks", "passMarks", "studentSelection", "sectionAssignment", "sectionAllocation", "rollPattern"],
    });

    useEffect(() => {
        if (!hasAdmissionTest && studentSelection === "passed") {
            setValue("studentSelection", "all");
        }
    }, [hasAdmissionTest, studentSelection, setValue]);

    async function handleSubmit(data: AdmissionConfigForm) {
        clearErrors();

        if (data.formEndDate < data.formStartDate) {
            setError("formEndDate", { type: "validate", message: "End date must be on or after start date." });

            return;
        }

        if (data.hasAdmissionTest && (Number(data.totalMarks) <= 0 || Number(data.passMarks) < 0 || Number(data.passMarks) > Number(data.totalMarks))) {
            setError("passMarks", { type: "validate", message: "Pass marks must be between zero and total marks." });

            return;
        }

        const payload = {
            ...data,

            totalMarks: data.hasAdmissionTest ? Number(data.totalMarks) : null,

            passMarks: data.hasAdmissionTest ? Number(data.passMarks) : null,

            sections: data.sections.map((section) => ({
                ...section,

                capacity: data.sectionAllocation === "fixed" ? Number(section.capacity) : null,
            })),

            studentSelection: data.hasAdmissionTest ? data.studentSelection : "all",
        };

        // Replace with your RTK Query mutation.

        console.log("Admission configuration:", payload);
    }

    return (
        <div className="bg-background min-h-screen p-4 md:p-6 lg:p-8">
            <div className="mx-auto max-w-5xl space-y-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <div className="text-muted mb-2 flex items-center gap-2 text-sm">
                            <Settings2 size={16} /> Admission Management
                        </div>

                        <h1 className="text-foreground text-2xl font-bold md:text-3xl">Admission Configuration</h1>

                        <p className="text-muted mt-1 text-sm">Set application dates, selection rules, sections and roll numbers.</p>
                    </div>

                    <div className="border-border bg-card text-muted rounded-lg border px-3 py-2 text-sm">Academic session settings</div>
                </div>

                <Form form={form} onSubmit={handleSubmit} className="space-y-5">
                    <section className={cardClass}>
                        <SectionHeader icon={CalendarDays} title="Session & Application Period" description="Choose the academic year and application dates." />

                        <div className={contentClass}>
                            <FormSelect<AdmissionConfigForm>
                                name="academicYear"
                                label="Academic Year"

                                options={["2026", "2027", "2028", "2029"].map((year) => ({ label: year, value: year }))}

                                required
                            />

                            <FormField<AdmissionConfigForm> name="formStartDate" label="Form Start Date" type="date" required />

                            <FormField<AdmissionConfigForm> name="formEndDate" label="Form End Date" type="date" min={formStartDate || undefined} required />
                        </div>
                    </section>

                    <section className={cardClass}>
                        <SectionHeader icon={Users} title="Eligibility & Student Selection" description="Decide whether an admission test is required and who can be selected." />

                        <div className="space-y-5 p-5">
                            <FormCheckbox<AdmissionConfigForm>
                                name="hasAdmissionTest"
                                label="Admission test required"

                                helperText="Turn this off if admission is based on applications only."
                            />

                            <div className="grid gap-5 sm:grid-cols-2">
                                {hasAdmissionTest && (
                                    <>
                                        <FormField<AdmissionConfigForm> name="totalMarks" label="Total Marks" type="number" min={1} required />

                                        <FormField<AdmissionConfigForm> name="passMarks" label="Pass Marks" type="number" min={0} max={Number(totalMarks)} required />
                                    </>
                                )}

                                <FormSelect<AdmissionConfigForm>
                                    name="studentSelection"
                                    label="Selection Method"

                                    options={studentSelectionOptions.filter((option) => hasAdmissionTest || option.value !== "passed")}

                                    required
                                />
                            </div>

                            {hasAdmissionTest && studentSelection === "passed" && (
                                <p className="bg-muted/10 text-muted rounded-lg px-4 py-3 text-sm">
                                    Passing criteria: at least <strong className="text-foreground">{passMarks || "0"}</strong> out of <strong className="text-foreground">{totalMarks || "0"}</strong>{" "}
                                    marks.
                                </p>
                            )}
                        </div>
                    </section>

                    <section className={cardClass}>
                        <SectionHeader icon={GraduationCap} title="Section Setup" description="Configure section names, gender assignment and student distribution." />

                        <div className="space-y-5 p-5">
                            <div className="grid gap-5 sm:grid-cols-2">
                                <FormSelect<AdmissionConfigForm>
                                    name="sectionAssignment"
                                    label="Gender Assignment"

                                    options={[
                                        { label: "Assign by gender", value: "gender" },
                                        { label: "Mixed-gender sections", value: "both" },
                                    ]}

                                    required
                                />

                                <FormSelect<AdmissionConfigForm>
                                    name="sectionAllocation"
                                    label="Student Distribution"

                                    options={[
                                        { label: "Distribute evenly", value: "average" },
                                        { label: "Set capacity per section", value: "fixed" },
                                    ]}

                                    required
                                />
                            </div>

                            <SectionFields
                                sectionAssignment={sectionAssignment}

                                sectionAllocation={sectionAllocation}
                            />

                            <p className="text-muted text-xs">
                                {sectionAllocation === "average"
                                    ? "Students will be distributed as evenly as possible across the sections above."
                                    : "Each section will be limited to the capacity you set."}
                            </p>
                        </div>
                    </section>

                    <section className={cardClass}>
                        <SectionHeader icon={Hash} title="Roll Numbering" description="Choose whether roll numbers continue across sections and genders or restart for each section." />

                        <div className="space-y-5 p-5">
                            <FormSelect<AdmissionConfigForm>
                                name="rollPattern"
                                label="Roll Number Pattern"

                                options={[
                                    { label: "Continuous across all sections (Doyel: 1–70, Payra: 71–140, Tiya: 141–210, Moyna: 211–280)", value: "continuous" },
                                    { label: "Restart for each section (Doyel: 1–70, Payra: 1–70, Tiya: 1–70, Moyna: 1–70)", value: "restart" },
                                    { label: "Continuous within each gender (Male: 1–140, Female: 1–140)", value: "continuous-by-gender" },
                                ]}

                                required
                            />

                            <RollPreview pattern={rollPattern} sectionAllocation={sectionAllocation} start={1} defaultCapacity={70} />
                        </div>
                    </section>

                    <div className="border-border bg-card flex flex-col gap-3 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-muted text-sm">Review the settings before saving.</p>

                        <Button type="submit" size="lg">
                            <Save size={16} className="mr-2" />
                            Save Configuration
                        </Button>
                    </div>
                </Form>
            </div>
        </div>
    );
}

function SectionFields({
    sectionAssignment,

    sectionAllocation,
}: {
    sectionAssignment: "gender" | "both";

    sectionAllocation: SectionAllocation;
}) {
    const { control } = useFormContext<AdmissionConfigForm>();

    const { fields } = useFieldArray({ control, name: "sections" });

    return (
        <div className="grid gap-3 sm:grid-cols-1">
            {fields.map((section, index) => (
                <div
                    key={section.id}

                    className="border-border grid items-end gap-3 rounded-lg border p-3 sm:grid-cols-3"
                >
                    <div className="space-y-1">
                        <label className="text-foreground block text-sm font-medium">Section Name</label>

                        <div className="border-border bg-muted/10 text-foreground flex min-h-10 items-center rounded-md border px-3 text-sm">{section.name || `Section ${index + 1}`}</div>
                    </div>

                    {sectionAssignment === "gender" ? (
                        <FormSelect<AdmissionConfigForm>
                            name={`sections.${index}.gender`}
                            label="Assigned Gender"

                            options={[
                                { label: "Male", value: "male" },
                                { label: "Female", value: "female" },
                            ]}

                            required
                        />
                    ) : (
                        <div className="text-muted pb-2 text-sm">Male & female students</div>
                    )}

                    <FormField<AdmissionConfigForm>
                        name={`sections.${index}.capacity`}

                        label="Maximum Students"

                        type="number"

                        min={1}

                        required
                    />
                </div>
            ))}
        </div>
    );
}


function RollPreview({
    pattern,
    sectionAllocation,
    start,
    defaultCapacity,
}: {
    pattern: RollPattern;
    sectionAllocation: SectionAllocation;
    start: number;
    defaultCapacity: number;
}) {
    const { control } = useFormContext<AdmissionConfigForm>();
    const { fields } = useFieldArray({ control, name: "sections" });
    const sections = useWatch({ control, name: "sections" }) ?? [];

    const getCapacity = (index: number) => {
        const section = sections[index];

        return sectionAllocation === "fixed"
            ? Math.max(1, Number(section?.capacity) || 1)
            : defaultCapacity;
    };

    const ranges = fields.map((field, index) => {
        const section = sections[index];
        const capacity = getCapacity(index);

        const previousCapacity = sections
            .slice(0, index)
            .reduce((total, previousSection, previousIndex) => {
                const previousSectionCapacity = getCapacity(previousIndex);

                if (pattern === "restart") {
                    return total;
                }

                if (pattern === "continuous") {
                    return total + previousSectionCapacity;
                }

                // Continuous within each gender
                if (
                    section?.gender === "male" ||
                    section?.gender === "female"
                ) {
                    return previousSection.gender === section.gender
                        ? total + previousSectionCapacity
                        : total;
                }

                // Fallback when gender is not assigned
                return total + previousSectionCapacity;
            }, 0);

        const first = start + previousCapacity;
        const last = first + capacity - 1;

        return {
            id: field.id,
            name: section?.name || field.name || `Section ${index + 1}`,
            gender: section?.gender,
            first,
            last,
            capacity,
        };
    });

    return (
        <div className="rounded-lg border border-border p-4">
            <div className="mb-3 flex items-center justify-between gap-3">
                <h3 className="text-sm font-semibold text-foreground">
                    Roll number preview
                </h3>
                <span className="text-xs text-muted">
                    {fields.length} sections
                </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {ranges.map((range) => (
                    <div
                        key={range.id}
                        className="rounded-lg bg-muted/10 p-3"
                    >
                        <p className="text-xs text-muted">
                            {range.name}
                            {range.gender && (
                                <span>
                                    {" "}·{" "}
                                    {range.gender === "male"
                                        ? "Male"
                                        : "Female"}
                                </span>
                            )}
                        </p>

                        <p className="mt-1 font-semibold text-foreground">
                            {range.first}–{range.last}
                        </p>

                        <p className="mt-1 text-xs text-muted">
                            Capacity: {range.capacity}
                        </p>
                    </div>
                ))}
            </div>

            {sectionAllocation === "average" && (
                <p className="mt-3 text-xs text-muted">
                    Preview assumes {defaultCapacity} students per section.
                </p>
            )}

            {pattern === "continuous" && (
                <p className="mt-3 text-xs text-muted">
                    Roll numbers continue across all sections and genders.
                </p>
            )}

            {pattern === "continuous-by-gender" && (
                <p className="mt-3 text-xs text-muted">
                    Roll numbers continue within each gender and restart
                    for the other gender.
                </p>
            )}
        </div>
    );
}
