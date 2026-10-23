"use client";

import { StudentInfoModal } from "../StudentInfoModal";

export const dummyStudent = {
    id: "student-001",
    studentId: "2026-001",
    roll: "1",

    admissionNo: "ADM-2026-001",
    name: "Rahim Ahmed",
    dateOfBirth: "2012-05-15",
    gender: "male",
    bloodGroup: "B+",
    religion: "islam",
    mobile: "01712345678",
    birthRegistrationNo: "20123456789012345",
    studentPhoto: undefined,
    disabilityOrSpecialNeeds: "",

    academicYear: "2026",
    class: "Class 6",
    previousSchool: "ABC High School",
    previousClass: "Class 5",

    fatherName: "Karim Ahmed",
    fatherNid: "1234567890",
    fatherOccupation: "Business",
    fatherMobile: "01712345678",
    fatherEmail: "karim@example.com",
    fatherAnnualIncome: "500000",

    motherName: "Fatema Begum",
    motherNid: "9876543210",
    motherOccupation: "Teacher",
    motherMobile: "01812345678",
    motherEmail: "fatema@example.com",

    guardianType: "father",
    guardianName: "Karim Ahmed",
    guardianRelationship: "Father",
    guardianMobile: "01712345678",
    guardianNid: "1234567890",
    guardianOccupation: "Business",

    presentDivision: "dhaka",
    presentDistrict: "narayanganj",
    presentUpazila: "araihazar",
    presentUnion: "duptara",
    presentPostOffice: "duptara",
    presentVillageRoad: "Main Road",
    presentHouseNo: "12",

    sameAsPresentAddress: true,
    permanentDivision: "Dhaka",
    permanentDistrict: "Narayanganj",
    permanentUpazila: "Araihazar",
    permanentUnion: "Duptara",
    permanentPostOffice: "Duptara",
    permanentVillageRoad: "Main Road",
    permanentHouseNo: "12",
};

const Page = () => {
    return (
        <StudentInfoModal
            student={dummyStudent}
            onClose={() => {
                console.log("Modal closed");
            }}
            onSave={async (studentId, values) => {
                console.log("Student ID:", studentId);
                console.log("Updated values:", values);
            }}
        />
    );
};

export default Page;