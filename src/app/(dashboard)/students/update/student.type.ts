export interface IStudent {
    id: string;
    studentId: string;
    name: string;
    gender: string;
    religion: string;
    fatherName: string;
    motherName: string;
    mobile: string;

    // Student Information
    dob?: string;
    bloodGroup?: string;
    brn?: string;
    studentPhoto?: string | null;
    disabilityOrSpecialNeeds?: string;

    // Academic Information
    roll: string;
    version?: string;
    class?: string;
    section?: string;
    shift?: string;
    group?: string;


    // Father's Information
    fatherNid?: string;
    fatherOccupation?: string;
    fatherMobile?: string;
    fatherEmail?: string;
    fatherAnnualIncome?: string;

    // Mother's Information
    motherNid?: string;
    motherOccupation?: string;
    motherMobile?: string;
    motherEmail?: string;

    // Guardian Information
    guardianType?: string;
    guardianName?: string;
    guardianRelationship?: string;
    guardianMobile?: string;
    guardianNid?: string;
    guardianOccupation?: string;

    // Present Address
    presentDivision?: string;
    presentDistrict?: string;
    presentUpazila?: string;
    presentUnion?: string;
    presentPostOffice?: string;
    presentVillageRoad?: string;
    presentHouseNo?: string;

    // Permanent Address
    sameAsPresentAddress?: boolean;
    permanentDivision?: string;
    permanentDistrict?: string;
    permanentUpazila?: string;
    permanentUnion?: string;
    permanentPostOffice?: string;
    permanentVillageRoad?: string;
    permanentHouseNo?: string;
}

export interface IStudentShortList {
    id: string;
    studentId: string;
    roll: string;
    name: string;
    fatherName: string;
    motherName: string;
    photoURL: string;
}
