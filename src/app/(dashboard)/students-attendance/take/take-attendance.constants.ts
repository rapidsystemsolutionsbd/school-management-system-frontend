import type {
    AttendanceStatus,
    IAttendanceOption,
    IAttendanceStudent,
    ITakeAttendanceForm,
} from "./take-attendance.types";

export const ATTENDANCE_STATUS = {
    PRESENT: "present",
    ABSENT: "absent",
    LATE: "late",
    LEAVE: "leave",
} as const satisfies Record<string, AttendanceStatus>;

export const attendanceStatusOptions: IAttendanceOption[] = [
    {
        id: ATTENDANCE_STATUS.PRESENT,
        name: "Present",
    },
    {
        id: ATTENDANCE_STATUS.ABSENT,
        name: "Absent",
    },
    {
        id: ATTENDANCE_STATUS.LATE,
        name: "Late",
    },
    {
        id: ATTENDANCE_STATUS.LEAVE,
        name: "Leave",
    },
];

export const EMPTY_ATTENDANCE_VALUES: ITakeAttendanceForm = {
    date: new Date().toLocaleDateString("en-CA"),
    sectionId: "",
    periodId: "",
    attendances: [],
};

/* Demo data: replace with setup/API data later. */

export const sectionOptions: IAttendanceOption[] = [
    { id: "section-001", name: "Doyel" },
    { id: "section-002", name: "Payra" },
    { id: "section-003", name: "Tiya" },
    { id: "section-004", name: "Moyna" },
];

export const periodOptions: IAttendanceOption[] = [
    { id: "period-001", name: "1st Period" },
    { id: "period-002", name: "2nd Period" },
    { id: "period-003", name: "3rd Period" },
    { id: "period-004", name: "4th Period" },
];

export const initialAttendanceStudents: IAttendanceStudent[] = [
    {
        id: "student-001",
        studentId: "student-001",
        admissionNo: "ADM-1001",
        studentName: "Rahim Ahmed",
        fatherName: "Karim Ahmed",
        roll: 1,
        sectionId: "section-001",
        className: "Class 6",
        sectionName: "Doyel",
    },
    {
        id: "student-002",
        studentId: "student-002",
        admissionNo: "ADM-1002",
        studentName: "Sakib Hasan",
        fatherName: "Abdul Hasan",
        roll: 2,
        sectionId: "section-001",
        className: "Class 6",
        sectionName: "Doyel",
    },
    {
        id: "student-003",
        studentId: "student-003",
        admissionNo: "ADM-1003",
        studentName: "Nusrat Jahan",
        fatherName: "Jamal Uddin",
        roll: 3,
        sectionId: "section-002",
        className: "Class 6",
        sectionName: "Payra",
    },
];