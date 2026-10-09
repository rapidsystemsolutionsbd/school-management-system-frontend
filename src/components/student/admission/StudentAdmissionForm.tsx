"use client";

import { useEffect } from "react";
import { useForm, useFormContext } from "react-hook-form";

import { Form } from "@/components/form";
import { Button } from "@/components/common/buttons";

import { StudentBasicInfo } from "./StudentBasicInfo";
import { AcademicInfo } from "./AcademicInfo";
import { FatherInfo } from "./FatherInfo";
import { MotherInfo } from "./MotherInfo";
import { GuardianInfo } from "./GuardianInfo";
import AddressInfo from "./AddressInfo";

import type { StudentAdmissionFormValues } from "@/features/students/student.types";

function AddressSync() {
    const { watch, setValue } = useFormContext<StudentAdmissionFormValues>();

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
    }, [sameAsPresentAddress, presentDivision, presentDistrict, presentUpazila, presentUnion, presentPostOffice, presentVillageRoad, presentHouseNo, setValue]);

    return null;
}

const defaultValues: StudentAdmissionFormValues = {
    admissionNo: "AUTO",
    studentId: "AUTO",

    studentName: "",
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
    const form = useForm<StudentAdmissionFormValues>({
        defaultValues,
        mode: "onBlur",
    });

    const handleSubmit = async (data: StudentAdmissionFormValues) => {
        console.log("Student Admission:", data);

        // Later:
        // await createStudent(data);
        // RTK Query mutation এখানে বসবে।
    };

    const handleReset = () => {
        form.reset(defaultValues);
    };

    return (
        <Form<StudentAdmissionFormValues> form={form} onSubmit={handleSubmit} className="space-y-8">
            <AddressSync />

            <div className="border-border bg-card rounded-xl border p-6 shadow-sm">
                <StudentBasicInfo />
            </div>

            <div className="border-border bg-card rounded-xl border p-6 shadow-sm">
                <AcademicInfo />
            </div>

            <div className="border-border bg-card rounded-xl border p-6 shadow-sm">
                <FatherInfo />
            </div>

            <div className="border-border bg-card rounded-xl border p-6 shadow-sm">
                <MotherInfo />
            </div>

            <div className="border-border bg-card rounded-xl border p-6 shadow-sm">
                <GuardianInfo />
            </div>

            <div className="border-border bg-card rounded-xl border p-6 shadow-sm">
                <AddressInfo />
            </div>

            <div className="flex justify-end gap-3">
                <Button type="reset" onClick={handleReset}>
                    Reset
                </Button>

                <Button type="submit" loading={form.formState.isSubmitting} loadingText="Saving...">
                    Save Student
                </Button>
            </div>
        </Form>
    );
}
