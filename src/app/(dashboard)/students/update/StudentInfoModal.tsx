"use client";

import { useEffect } from "react";
import { useForm, useFormContext } from "react-hook-form";
import { X } from "lucide-react";

import { Form } from "@/components/form";
import { Button } from "@/components/common/buttons";

import { StudentBasicInfo } from "@/components/student/admission/StudentBasicInfo";
import { FatherInfo } from "@/components/student/admission/FatherInfo";
import { MotherInfo } from "@/components/student/admission/MotherInfo";
import { GuardianInfo } from "@/components/student/admission/GuardianInfo";
import AddressInfo from "@/components/student/admission/AddressInfo";
import { ClassInfo } from "./ClassInfo";
import { dummyStudent } from "./modal/page";
import { IStudent } from "./student.type";

type StudentEditValues = IStudent & {
    id: string;
    roll: string;
};

interface StudentInfoModalProps {
    student: StudentEditValues;
    onClose: () => void;
    onSave: (
        studentId: string,
        values: StudentEditValues,
    ) => void | Promise<void>;
}

export type StudentUpdateFormValues = Partial<
    Omit<IStudent, "id" | "studentId" | "roll">
> & {
    id: string;
    studentId: string;
    roll: string;
};

const presentFields = [
    "presentDivision",
    "presentDistrict",
    "presentUpazila",
    "presentUnion",
    "presentPostOffice",
    "presentVillageRoad",
    "presentHouseNo",
] as const;

const permanentFields = [
    "permanentDivision",
    "permanentDistrict",
    "permanentUpazila",
    "permanentUnion",
    "permanentPostOffice",
    "permanentVillageRoad",
    "permanentHouseNo",
] as const;

function AddressSync() {
    const { watch, setValue } = useFormContext<IStudent>();
    const sameAsPresentAddress = watch("sameAsPresentAddress");

    useEffect(() => {
        if (!sameAsPresentAddress) return;

        const values = watch();

        presentFields.forEach((field, index) => {
            setValue(permanentFields[index], values[field], {
                shouldDirty: true,
            });
        });
    }, [sameAsPresentAddress, watch, setValue]);

    return null;
}

export function StudentInfoModal({
    student,
    onClose,
    onSave,
}: StudentInfoModalProps) {
    const form = useForm<StudentUpdateFormValues>({
        defaultValues: dummyStudent,
        mode: "onBlur",
    });

    // const student = dummyStudent


    useEffect(() => {
        form.reset(student);
    }, [student, form]);


    const handleSave = async (
        values: StudentUpdateFormValues,
    ) => {
        await onSave(student.studentId, {
            ...student,
            ...values,
        });
    };

    return (
        <div
            className="fixed inset-0 z-100 flex items-center
                justify-center bg-foreground/40 p-4 backdrop-blur-sm"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="student-edit-title"
                className="flex max-h-[92vh] w-full max-w-6xl
                    flex-col overflow-hidden rounded-xl border
                    border-border bg-background shadow-xl"
            >
                <div className="flex items-center justify-between
                    border-b border-border bg-card px-6 py-4">
                    <div>
                        <h2
                            id="student-edit-title"
                            className="text-lg font-semibold text-foreground"
                        >
                            Update Student Information
                        </h2>

                        <p className="mt-1 text-sm text-muted">
                            Student ID: {student.studentId}
                            {" · "}
                            Roll: {student.roll}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close modal"
                        className="rounded-lg p-2 text-muted
                            transition hover:bg-muted/50
                            hover:text-foreground"
                    >
                        <X className="size-5" />
                    </button>
                </div>

                <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">
                    <Form<StudentUpdateFormValues>
                        form={form}
                        onSubmit={handleSave}
                        className="space-y-6"
                    >
                        <AddressSync />

                        <div className="rounded-xl border border-border
                            bg-card p-4 shadow-sm sm:p-6">
                            <StudentBasicInfo isEdit={true} />
                        </div>

                        <div className="rounded-xl border border-border
                            bg-card p-4 shadow-sm sm:p-6">
                            <ClassInfo />
                        </div>

                        <div className="rounded-xl border border-border
                            bg-card p-4 shadow-sm sm:p-6">
                            <FatherInfo />
                        </div>

                        <div className="rounded-xl border border-border
                            bg-card p-4 shadow-sm sm:p-6">
                            <MotherInfo />
                        </div>

                        <div className="rounded-xl border border-border
                            bg-card p-4 shadow-sm sm:p-6">
                            <GuardianInfo />
                        </div>

                        <div className="rounded-xl border border-border
                            bg-card p-4 shadow-sm sm:p-6">
                            <AddressInfo />
                        </div>

                        <div className="sticky bottom-0 flex justify-end
                            gap-3 border-t border-border bg-background
                            py-4">
                            <Button
                                type="cancel"
                                onClick={onClose}
                            >
                                Cancel
                            </Button>

                            <Button
                                type="submit"
                                loading={form.formState.isSubmitting}
                                loadingText="Saving..."
                            >
                                Save Changes
                            </Button>
                        </div>
                    </Form>
                </div>
            </div>
        </div>
    );
}
