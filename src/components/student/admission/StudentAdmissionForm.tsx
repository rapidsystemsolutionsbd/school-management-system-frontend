
"use client";

import { useEffect, useState } from "react";
import { useForm, useFormContext } from "react-hook-form";
import { CheckCircle2, FileText, ShieldCheck, UserRound } from "lucide-react";

import { Form } from "@/components/form";
import { Button } from "@/components/common/buttons";

import { StudentBasicInfo } from "./StudentBasicInfo";
import { AcademicInfo } from "./AcademicInfo";
import { FatherInfo } from "./FatherInfo";
import { MotherInfo } from "./MotherInfo";
import { GuardianInfo } from "./GuardianInfo";
import AddressInfo from "./AddressInfo";

import type { StudentAdmissionFormValues } from "@/features/students/student.types";
import { useRouter } from "next/navigation";

type AdmissionStep = 1 | 2 | 3;

interface IVerificationData {
    birthRegistrationNo: string;
    dateOfBirth: string;
}

function StepIndicator({ currentStep }: { currentStep: AdmissionStep }) {
    const steps = [
        { id: 1, label: "Verification", icon: ShieldCheck },
        { id: 2, label: "Admission Form", icon: FileText },
        { id: 3, label: "Completed", icon: CheckCircle2 },
    ];

    return (
        <div className="mb-8">
            <div className="flex items-center justify-between">
                {steps.map((step, index) => {
                    const Icon = step.icon;
                    const completed = currentStep > step.id;
                    const active = currentStep === step.id;

                    return (
                        <div key={step.id} className="flex flex-1 items-center last:flex-none">
                            <div className="flex flex-col items-center gap-2">
                                <div
                                    className={`flex h-10 w-10 items-center justify-center rounded-full border ${completed || active
                                        ? "border-primary bg-primary text-primary-foreground"
                                        : "border-border bg-card text-muted-foreground"
                                        }`}
                                >
                                    {completed ? (
                                        <CheckCircle2 size={20} />
                                    ) : (
                                        <Icon size={20} />
                                    )}
                                </div>

                                <span
                                    className={`whitespace-nowrap text-xs font-medium sm:text-sm ${active || completed
                                        ? "text-foreground"
                                        : "text-muted-foreground"
                                        }`}
                                >
                                    {step.label}
                                </span>
                            </div>

                            {index !== steps.length - 1 && (
                                <div
                                    className={`mx-2 mb-6 h-0.5 flex-1 ${completed ? "bg-primary" : "bg-border"
                                        }`}
                                />
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

function AddressSync() {
    const { watch, setValue } =
        useFormContext<StudentAdmissionFormValues>();

    const sameAsPresentAddress = watch("sameAsPresentAddress");

    const presentDivision = watch("presentDivision");
    const presentDistrict = watch("presentDistrict");
    const presentUpazila = watch("presentUpazila");
    const presentUnion = watch("presentUnion");
    const presentPostOffice = watch("presentPostOffice");
    const presentVillageRoad = watch("presentVillageRoad");
    const presentHouseNo = watch("presentHouseNo");

    useEffect(() => {
        if (!sameAsPresentAddress) return;

        setValue("permanentDivision", presentDivision);
        setValue("permanentDistrict", presentDistrict);
        setValue("permanentUpazila", presentUpazila);
        setValue("permanentUnion", presentUnion);
        setValue("permanentPostOffice", presentPostOffice);
        setValue("permanentVillageRoad", presentVillageRoad);
        setValue("permanentHouseNo", presentHouseNo);
    }, [
        sameAsPresentAddress,
        presentDivision,
        presentDistrict,
        presentUpazila,
        presentUnion,
        presentPostOffice,
        presentVillageRoad,
        presentHouseNo,
        setValue,
    ]);

    return null;
}

const defaultValues: StudentAdmissionFormValues = {
    admissionNo: "AUTO",
    studentId: "AUTO",

    name: "",
    dateOfBirth: "",
    gender: "",
    bloodGroup: "",
    religion: "",
    birthRegistrationNo: "",
    studentPhoto: undefined,
    disabilityOrSpecialNeeds: "",

    academicYear: "",
    class: "",
    previousSchool: "",
    previousClass: "",

    fatherName: "",
    fatherNid: "",
    fatherOccupation: "",
    fatherMobile: "",
    fatherEmail: "",
    fatherAnnualIncome: "",

    motherName: "",
    motherNid: "",
    motherOccupation: "",
    motherMobile: "",
    motherEmail: "",

    guardianType: "",
    guardianName: "",
    guardianRelationship: "",
    guardianMobile: "",
    guardianNid: "",
    guardianOccupation: "",

    presentDivision: "",
    presentDistrict: "",
    presentUpazila: "",
    presentUnion: "",
    presentPostOffice: "",
    presentVillageRoad: "",
    presentHouseNo: "",

    sameAsPresentAddress: false,

    permanentDivision: "",
    permanentDistrict: "",
    permanentUpazila: "",
    permanentUnion: "",
    permanentPostOffice: "",
    permanentVillageRoad: "",
    permanentHouseNo: "",
};


export function StudentAdmissionForm() {
    const router = useRouter();
    const [isSubmitted, setIsSubmitted] = useState(false);

    const form = useForm<StudentAdmissionFormValues>({
        defaultValues,
        mode: "onBlur",
    });

    useEffect(() => {
        const verification = sessionStorage.getItem(
            "admissionVerification"
        );

        if (!verification) {
            router.replace("/admission");
            return;
        }

        const parsed = JSON.parse(verification);

        form.setValue(
            "birthRegistrationNo",
            parsed.birthRegistrationNo
        );

        form.setValue("dateOfBirth", parsed.dateOfBirth);
    }, [form, router]);

    const handleSubmit = async (data: StudentAdmissionFormValues) => {
        try {
            /*
             * TODO: Submit admission using RTK Query mutation.
             *
             * const response = await createAdmission(data).unwrap();
             */

            console.log("Student Admission:", data);

            sessionStorage.removeItem("admissionVerification");

            setIsSubmitted(true);
        } catch (error) {
            console.error("Admission submission failed:", error);
        }
    };

    const handleReset = () => {
        form.reset(defaultValues);
    };

    if (isSubmitted) {
        return (
            <div className="mx-auto max-w-xl rounded-xl border border-border bg-card p-8 text-center shadow-sm">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10 text-green-600">
                    <CheckCircle2 size={36} />
                </div>

                <h2 className="text-2xl font-bold">
                    Application Submitted!
                </h2>

                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    Your admission application has been submitted successfully.
                    Keep your BRN and Date of Birth safe. You will need them
                    to access your admission documents later.
                </p>

                <Button
                    type="cancel"
                    className="mt-7"
                    onClick={() => router.push("/admission")}
                >
                    Go to Admission Page
                </Button>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-6xl">
            <div className="mb-8">
                <h1 className="text-2xl font-bold tracking-tight">
                    Student Admission Form
                </h1>

                <p className="mt-1 text-sm text-muted-foreground">
                    Complete all required information to submit your application.
                </p>
            </div>

            <Form<StudentAdmissionFormValues>
                form={form}
                onSubmit={handleSubmit}
                className="space-y-8"
            >
                <AddressSync />

                <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                    <StudentBasicInfo />
                </div>

                <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                    <AcademicInfo />
                </div>

                <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                    <FatherInfo />
                </div>

                <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                    <MotherInfo />
                </div>

                <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                    <GuardianInfo />
                </div>

                <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                    <AddressInfo />
                </div>

                <div className="flex justify-end gap-3">
                    <Button
                        type="reset"
                        onClick={handleReset}
                    >
                        Reset
                    </Button>

                    <Button
                        type="submit"
                        loading={form.formState.isSubmitting}
                        loadingText="Submitting..."
                    >
                        Submit Admission
                    </Button>
                </div>
            </Form>
        </div>
    );
}
