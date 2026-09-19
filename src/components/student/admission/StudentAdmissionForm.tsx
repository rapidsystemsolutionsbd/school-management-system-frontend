"use client";

import { useEffect } from "react";
import { useFormContext } from "react-hook-form";

import {
    Form,
} from "@/components/form";

import {
    StudentBasicInfo,
} from "./StudentBasicInfo";

import {
    AcademicInfo,
} from "./AcademicInfo";

import {
    FatherInfo,
} from "./FatherInfo";

import {
    MotherInfo,
} from "./MotherInfo";

import {
    GuardianInfo,
} from "./GuardianInfo";

// import {
//     AddressInfo,
// } from "./AddressInfo";

import {
    studentAdmissionSchema,
} from "@/features/students/student.schema";

import type {
    StudentAdmissionFormValues,
} from "@/features/students/student.types";
import { Button } from "@/components/common/buttons";
import AddressInfo from "./AddressInfo";

function AddressSync() {
    const {
        watch,
        setValue,
    } = useFormContext<StudentAdmissionFormValues>();

    const sameAsPresentAddress = watch(
        "sameAsPresentAddress"
    );

    const presentDivision = watch(
        "presentDivision"
    );

    const presentDistrict = watch(
        "presentDistrict"
    );

    const presentUpazila = watch(
        "presentUpazila"
    );

    const presentPostOffice = watch(
        "presentPostOffice"
    );

    const presentVillageRoad = watch(
        "presentVillageRoad"
    );

    const presentHouseNo = watch(
        "presentHouseNo"
    );

    useEffect(() => {
        if (!sameAsPresentAddress) return;

        setValue(
            "permanentDivision",
            presentDivision
        );

        setValue(
            "permanentDistrict",
            presentDistrict
        );

        setValue(
            "permanentUpazila",
            presentUpazila
        );

        setValue(
            "permanentPostOffice",
            presentPostOffice
        );

        setValue(
            "permanentVillageRoad",
            presentVillageRoad
        );

        setValue(
            "permanentHouseNo",
            presentHouseNo
        );
    }, [
        sameAsPresentAddress,
        presentDivision,
        presentDistrict,
        presentUpazila,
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
    presentPostOffice: "",
    presentVillageRoad: "",
    presentHouseNo: "",

    sameAsPresentAddress: false,

    permanentDivision: "",
    permanentDistrict: "",
    permanentUpazila: "",
    permanentPostOffice: "",
    permanentVillageRoad: "",
    permanentHouseNo: "",
};

export function StudentAdmissionForm() {
    const handleSubmit = (
        data: StudentAdmissionFormValues
    ) => {
        console.log(
            "Student Admission:",
            data
        );

        // Later:
        // createStudent(data)
        // RTK Query mutation এখানে বসবে
    };

    return (
        <Form<StudentAdmissionFormValues>
            defaultValues={defaultValues}
            onSubmit={handleSubmit}
            options={{
                mode: "onBlur",
            }}
            className="space-y-8"
        >
            <AddressSync />

            <div className="rounded-xl border bg-card p-6 shadow-sm">
                <StudentBasicInfo />
            </div>

            <div className="rounded-xl border bg-card p-6 shadow-sm">
                <AcademicInfo />
            </div>

            <div className="rounded-xl border bg-card p-6 shadow-sm">
                <FatherInfo />
            </div>

            <div className="rounded-xl border bg-card p-6 shadow-sm">
                <MotherInfo />
            </div>

            <div className="rounded-xl border bg-card p-6 shadow-sm">
                <GuardianInfo />
            </div>

            <div className="rounded-xl border bg-card p-6 shadow-sm">
                <AddressInfo />
            </div>

            <div className="flex justify-end gap-3">
                <Button type="reset" />


                <Button
                    type="submit"
                >
                    {/* Save Student */}
                </Button>
            </div>
        </Form>
    );
}