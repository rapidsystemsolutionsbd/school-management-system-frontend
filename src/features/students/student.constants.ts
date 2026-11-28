import { ISetupOption } from "@/app/(dashboard)/configuration/class-config/class-configuration.types";
import { IGroupOption } from "@/app/(dashboard)/configuration/group-config/group-configuration.types";

export const genderOptions: ISetupOption[] = [
    { name: "Male", id: "male" },
    { name: "Female", id: "female" },
    { name: "Other", id: "other" },
];

export const bloodgroups: ISetupOption[] = [
    { name: "A+", id: "A+" },
    { name: "A-", id: "A-" },
    { name: "B+", id: "B+" },
    { name: "B-", id: "B-" },
    { name: "AB+", id: "AB+" },
    { name: "AB-", id: "AB-" },
    { name: "O+", id: "O+" },
    { name: "O-", id: "O-" },
];

export const religionOptions: ISetupOption[] = [
    { name: "Islam", id: "islam" },
    { name: "Hinduism", id: "hinduism" },
    { name: "Christianity", id: "christianity" },
    { name: "Buddhism", id: "buddhism" },
    { name: "Other", id: "other" },
];


export const guardianTypeOptions: ISetupOption[] = [
    { name: "Father", id: "father" },
    { name: "Mother", id: "mother" },
    { name: "Legal Guardian", id: "legal_guardian" },
    { name: "Other", id: "other" },
];

export const relationshipOptions: ISetupOption[] = [
    { name: "Uncle", id: "uncle" },
    { name: "Aunt", id: "aunt" },
    { name: "Grandfather", id: "grandfather" },
    { name: "Grandmother", id: "grandmother" },
    { name: "Brother", id: "brother" },
    { name: "Sister", id: "sister" },
    { name: "Other", id: "other" },
];

export const statusOptions: IGroupOption[] = [
    { name: "Active", id: "active" },
    { name: "Inactive", id: "inactive" },
]

export const monthsOptions: IGroupOption[] = [
    { name: "January", id: "january" },
    { name: "February", id: "february" },
    { name: "March", id: "march" },
    { name: "April", id: "april" },
    { name: "May", id: "may" },
    { name: "June", id: "june" },
    { name: "July", id: "july" },
    { name: "August", id: "august" },
    { name: "September", id: "september" },
    { name: "October", id: "october" },
    { name: "November", id: "november" },
    { name: "December", id: "december" },
]


export const feeHeadOptions: ISetupOption[] = [
    { id: "FH-001", name: "Admission Fees" },
    { id: "FH-002", name: "Tuition Fees" },
    { id: "FH-003", name: "Exam Fees" },
    { id: "FH-004", name: "Registration Fee" },
    { id: "FH-005", name: "Absent Fine" },
];
export const feeSubHeadOptions: ISetupOption[] = [
    { id: "FSH-001", name: "Yearly" },
    { id: "FSH-002", name: "January" },
    { id: "FSH-003", name: "February" },
    { id: "FSH-004", name: "March" },
    { id: "FSH-005", name: "April" },
    { id: "FSH-006", name: "May" },
    { id: "FSH-007", name: "June" },
    { id: "FSH-008", name: "July" },
    { id: "FSH-009", name: "August" },
    { id: "FSH-010", name: "September" },
    { id: "FSH-011", name: "October" },
    { id: "FSH-012", name: "November" },
    { id: "FSH-013", name: "December" },
    { id: "FSH-014", name: "Half Yearly Exam" },
    { id: "FSH-015", name: "Annual Exam" },
    { id: "FSH-016", name: "Pre Test Exam" },
    { id: "FSH-017", name: "Test Exam" },
];

export const ledgerTypeOptions = [
    { name: "Cash & Cash Equivalence", id: "cash" },
    { name: "Regular Income", id: "income" },
    { name: "Regular Expense", id: "expense" },
];

export const studentOptions: ISetupOption[] = [
    { id: "1", name: "1-John Doe" },
    { id: "2", name: "2-Jane Smith" },
    { id: "3", name: "3-Michael Johnson" },

]