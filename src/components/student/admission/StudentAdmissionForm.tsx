
"use client";

import { useEffect, useState } from "react";
import { useForm, useFormContext } from "react-hook-form";
import { CheckCircle2 } from "lucide-react";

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
import { toast } from "react-toastify";
import { getApiErrorMessage } from "@/lib/ApiErrorHandle";
import { useAdmitStudentMutation } from "@/lib/api/admissionApi";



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
    dob: "",
    gender: "",
    bloodGroup: "",
    religion: "",
    brn: "",
    studentPhoto: undefined,
    disabilityOrSpecialNeeds: "",

    academicYearId: "",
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
    const [admitStudent, { isLoading: isSubmitting }] =
        useAdmitStudentMutation();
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
            "brn",
            parsed.brn
        );

        form.setValue("dob", parsed.dob);
    }, [form, router]);


    const handleSubmit = async (data: StudentAdmissionFormValues) => {
        const payload = {
            basicInfo: {
                studentName: data.name,
                dateOfBirth: data.dob,
                gender: data.gender,
                bloodGroup: data.bloodGroup,
                religion: data.religion,
                birthRegistrationNo: data.brn,
                disabilityOrSpecialNeeds: data.disabilityOrSpecialNeeds,
                photoUrl: "",
            },

            academicInfo: {
                academicYearId: data.academicYearId,
                classId: data.class,
                roll: "",
                admissionDate: new Date().toISOString().split("T")[0],
                previousSchool: data.previousSchool,
                previousClass: data.previousClass,
            },

            father: {
                name: data.fatherName,
                nid: data.fatherNid,
                occupation: data.fatherOccupation,
                mobile: data.fatherMobile,
                email: data.fatherEmail,
                annualIncome: Number(data.fatherAnnualIncome) || 0,
            },

            mother: {
                name: data.motherName,
                nid: data.motherNid,
                occupation: data.motherOccupation,
                mobile: data.motherMobile,
                email: data.motherEmail,
                annualIncome: 0,
            },

            guardian: {
                guardianType: data.guardianType,
                name: data.guardianName,
                relationship: data.guardianRelationship,
                mobile: data.guardianMobile,
                nid: data.guardianNid,
                occupation: data.guardianOccupation,
            },

            presentAddress: {
                division: data.presentDivision,
                district: data.presentDistrict,
                upazila: data.presentUpazila,
                union: data.presentUnion,
                postOffice: data.presentPostOffice,
                postCode: "",
                villageRoad: data.presentVillageRoad,
                houseNo: data.presentHouseNo,
            },

            sameAsPresentAddress: data.sameAsPresentAddress,

            permanentAddress: {
                division: data.sameAsPresentAddress
                    ? data.presentDivision
                    : data.permanentDivision,
                district: data.sameAsPresentAddress
                    ? data.presentDistrict
                    : data.permanentDistrict,
                upazila: data.sameAsPresentAddress
                    ? data.presentUpazila
                    : data.permanentUpazila,
                union: data.sameAsPresentAddress
                    ? data.presentUnion
                    : data.permanentUnion,
                postOffice: data.sameAsPresentAddress
                    ? data.presentPostOffice
                    : data.permanentPostOffice,
                postCode: "",
                villageRoad: data.sameAsPresentAddress
                    ? data.presentVillageRoad
                    : data.permanentVillageRoad,
                houseNo: data.sameAsPresentAddress
                    ? data.presentHouseNo
                    : data.permanentHouseNo,
            },
        };

        try {
            console.log("Admission Payload:", payload);

            const response = await admitStudent(payload).unwrap();

            if (response.success) {
                sessionStorage.removeItem("admissionVerification");
                setIsSubmitted(true);

                toast.success(
                    response.message || "Admission submitted successfully."
                );
            }
        } catch (error) {
            console.error("Admission submission failed:", error);
            getApiErrorMessage(error);
        }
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
                        type="submit"
                        disabled={isSubmitting}
                        loading={isSubmitting}
                        loadingText="Submitting..."
                    >
                        Submit Admission
                    </Button>
                </div>
            </Form>
        </div>
    );
}
