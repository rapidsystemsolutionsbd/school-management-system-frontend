"use client";

import { useForm } from "react-hook-form";

import { Form } from "@/components/form";
import { Button } from "@/components/common/buttons";

interface StudentMark {
    studentId: string;
    admissionNo: string;
    studentName: string;
    fatherName: string;
    motherName: string;
    class: string;
    marks: string;
}

interface StudentAdmissionTestMarkEntryValues {
    students: StudentMark[];
}

const defaultValues: StudentAdmissionTestMarkEntryValues = {
    students: [
        {
            studentId: "1",
            admissionNo: "ADM-001",
            studentName: "Rahim Ahmed",
            fatherName: "Karim Ahmed",
            motherName: "Fatema Begum",
            class: "Six",
            marks: "",
        },
        {
            studentId: "2",
            admissionNo: "ADM-002",
            studentName: "Sadia Akter",
            fatherName: "Abdul Mannan",
            motherName: "Rokeya Begum",
            class: "Six",
            marks: "",
        },
    ],
};

export default function StudentAdmissionTestMarkEntry() {
    const form = useForm<StudentAdmissionTestMarkEntryValues>({
        defaultValues,
        mode: "onBlur",
    });

    const handleSubmit = async (data: StudentAdmissionTestMarkEntryValues) => {
        console.log("Admission Test Marks:", data.students);

        // Later: save marks using RTK Query
    };

    return (
        <Form<StudentAdmissionTestMarkEntryValues> form={form} onSubmit={handleSubmit} className="space-y-4">
            <div className="border-border bg-card rounded-xl border">
                <div className="border-border border-b p-5">
                    <h2 className="text-foreground text-lg font-semibold">Admission Test Mark Entry</h2>

                    <p className="text-muted-foreground mt-1 text-sm">Enter admission test marks for students.</p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-250 text-left text-sm">
                        <thead className="bg-muted/50 text-muted-foreground">
                            <tr>
                                <th className="px-4 py-3 font-medium">#</th>
                                <th className="px-4 py-3 font-medium">Admission No.</th>
                                <th className="px-4 py-3 font-medium">Student Name</th>
                                <th className="px-4 py-3 font-medium">Father`s Name</th>
                                <th className="px-4 py-3 font-medium">Mother`s Name</th>
                                <th className="px-4 py-3 font-medium">Class</th>
                                <th className="px-4 py-3 font-medium">Obtained Marks</th>
                            </tr>
                        </thead>

                        <tbody className="divide-border divide-y">
                            {form.watch("students").map((student, index) => (
                                <tr key={student.studentId} className="hover:bg-muted/30 transition-colors">
                                    <td className="text-muted-foreground px-4 py-3">{index + 1}</td>

                                    <td className="text-foreground px-4 py-3 font-medium">{student.admissionNo}</td>

                                    <td className="text-foreground px-4 py-3">{student.studentName}</td>

                                    <td className="text-muted-foreground px-4 py-3">{student.fatherName}</td>

                                    <td className="text-muted-foreground px-4 py-3">{student.motherName}</td>

                                    <td className="text-foreground px-4 py-3">{student.class}</td>

                                    <td className="px-4 py-3">
                                        <input
                                            type="number"
                                            min={0}
                                            {...form.register(`students.${index}.marks`, {
                                                min: {
                                                    value: 0,
                                                    message: "Marks cannot be negative",
                                                },
                                            })}
                                            placeholder="Enter marks"
                                            className="border-input bg-background text-foreground focus:border-ring focus:ring-ring/20 w-28 rounded-md border px-3 py-2 transition outline-none focus:ring-2"
                                        />

                                        {form.formState.errors.students?.[index]?.marks && <p className="text-danger mt-1 text-xs">{form.formState.errors.students[index]?.marks?.message}</p>}
                                    </td>
                                </tr>
                            ))}

                            {form.watch("students").length === 0 && (
                                <tr>
                                    <td colSpan={7} className="text-muted-foreground px-4 py-10 text-center">
                                        No students found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="border-border flex justify-end border-t p-4">
                    <Button type="submit" loading={form.formState.isSubmitting} loadingText="Saving...">
                        Save Marks
                    </Button>
                </div>
            </div>
        </Form>
    );
}
