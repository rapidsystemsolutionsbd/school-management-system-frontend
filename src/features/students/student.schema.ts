import { z } from "zod";

const mobileRegex = /^01[3-9]\d{8}$/;
const nidRegex = /^\d{10,17}$/;
const birthRegistrationRegex = /^\d{17}$/;

export const studentAdmissionSchema = z.object({
    // =========================
    // Student Information
    // =========================

    admissionNo: z.string(),
    studentId: z.string(),

    studentName: z
        .string()
        .min(2, "Student name is required"),

    dateOfBirth: z
        .string()
        .min(1, "Date of birth is required"),

    gender: z
        .string()
        .min(1, "Gender is required"),

    bloodGroup: z.string().optional(),

    religion: z.string().optional(),

    birthRegistrationNo: z
        .string()
        .regex(
            birthRegistrationRegex,
            "Birth Registration Number must be 17 digits"
        ),

    studentPhoto: z
        .any()
        .optional(),

    disabilityOrSpecialNeeds: z
        .string()
        .optional(),

    // =========================
    // Academic Information
    // =========================

    academicYear: z
        .string()
        .min(1, "Academic year is required"),

    class: z
        .string()
        .min(1, "Class is required"),

    previousSchool: z
        .string()
        .optional(),

    previousClass: z
        .string()
        .optional(),

    // =========================
    // Father's Information
    // =========================

    fatherName: z
        .string()
        .min(2, "Father's name is required"),

    fatherNid: z
        .string()
        .regex(
            nidRegex,
            "Enter a valid NID number"
        )
        .optional()
        .or(z.literal("")),

    fatherOccupation: z
        .string()
        .optional(),

    fatherMobile: z
        .string()
        .regex(
            mobileRegex,
            "Enter a valid Bangladeshi mobile number"
        ),

    fatherEmail: z
        .string()
        .email("Enter a valid email")
        .optional()
        .or(z.literal("")),

    fatherAnnualIncome: z
        .string()
        .optional(),

    // =========================
    // Mother's Information
    // =========================

    motherName: z
        .string()
        .min(2, "Mother's name is required"),

    motherNid: z
        .string()
        .regex(
            nidRegex,
            "Enter a valid NID number"
        )
        .optional()
        .or(z.literal("")),

    motherOccupation: z
        .string()
        .optional(),

    motherMobile: z
        .string()
        .regex(
            mobileRegex,
            "Enter a valid Bangladeshi mobile number"
        ),

    motherEmail: z
        .string()
        .email("Enter a valid email")
        .optional()
        .or(z.literal("")),

    // =========================
    // Guardian Information
    // =========================

    guardianType: z
        .string()
        .min(1, "Guardian type is required"),

    guardianName: z
        .string()
        .min(2, "Guardian name is required"),

    guardianRelationship: z
        .string()
        .min(1, "Relationship is required"),

    guardianMobile: z
        .string()
        .regex(
            mobileRegex,
            "Enter a valid Bangladeshi mobile number"
        ),

    guardianNid: z
        .string()
        .regex(
            nidRegex,
            "Enter a valid NID number"
        )
        .optional()
        .or(z.literal("")),

    guardianOccupation: z
        .string()
        .optional(),

    // =========================
    // Present Address
    // =========================

    presentDivision: z
        .string()
        .min(1, "Division is required"),

    presentDistrict: z
        .string()
        .min(1, "District is required"),

    presentUpazila: z
        .string()
        .min(1, "Upazila is required"),
    presentUnion: z
        .string()
        .min(1, "Union is required"),

    presentPostOffice: z
        .string()
        .min(1, "Post office is required"),

    presentVillageRoad: z
        .string()
        .min(1, "Village / Road is required"),

    presentHouseNo: z
        .string()
        .optional(),

    // =========================
    // Permanent Address
    // =========================

    sameAsPresentAddress: z.boolean(),

    permanentDivision: z
        .string()
        .min(1, "Division is required"),

    permanentDistrict: z
        .string()
        .min(1, "District is required"),

    permanentUpazila: z
        .string()
        .min(1, "Upazila is required"),

    permanentUnion: z
        .string()
        .min(1, "Union is required"),

    permanentPostOffice: z
        .string()
        .min(1, "Post office is required"),

    permanentVillageRoad: z
        .string()
        .min(1, "Village / Road is required"),

    permanentHouseNo: z
        .string()
        .optional(),
});

export type StudentAdmissionSchema = z.infer<
    typeof studentAdmissionSchema
>;