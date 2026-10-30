import { IMonthlyAttdendanceResponse } from "./attendance.type";

export const dummyAttendanceData: IMonthlyAttdendanceResponse[] = [
    // January 2026 - Doyel
    {
        section: "Doyel",
        month: "January",
        year: 2026,
        students: [
            {
                studentId: "STU-001",
                roll: 1,
                studentName: "Rahim Ahmed",
                present: [1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 14, 15, 16, 17, 18, 19, 21, 22, 23, 24, 25],
                absent: [6, 13, 20],
                leave: [26],
            },
            {
                studentId: "STU-002",
                roll: 2,
                studentName: "Karim Hasan",
                present: [1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 15, 16, 17, 18, 19, 20, 22, 23, 24],
                absent: [7, 14, 21],
                leave: [25, 26],
            },
            {
                studentId: "STU-003",
                roll: 3,
                studentName: "Nusrat Jahan",
                present: [1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13, 14, 16, 17, 18, 19, 20, 21, 23, 24, 25],
                absent: [8, 15, 22],
                leave: [26],
            },
            {
                studentId: "STU-004",
                roll: 4,
                studentName: "Sadia Akter",
                present: [1, 2, 3, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 16, 17, 19, 20, 21, 22, 24, 25],
                absent: [4, 11, 18],
                leave: [23, 26],
            },
        ],
    },

    // January 2026 - Payra
    {
        section: "Payra",
        month: "January",
        year: 2026,
        students: [
            {
                studentId: "STU-005",
                roll: 1,
                studentName: "Sakib Hossain",
                present: [1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 15, 16, 17, 18, 19, 20, 22, 23, 24, 25],
                absent: [7, 14, 21],
                leave: [26],
            },
            {
                studentId: "STU-006",
                roll: 2,
                studentName: "Mim Akter",
                present: [1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 14, 15, 16, 17, 18, 19, 21, 22, 23, 24],
                absent: [6, 13, 20],
                leave: [25, 26],
            },
        ],
    },

    // February 2026 - Doyel
    {
        section: "Doyel",
        month: "February",
        year: 2026,
        students: [
            {
                studentId: "STU-001",
                roll: 1,
                studentName: "Rahim Ahmed",
                present: [1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 14, 15, 16, 17, 18, 19, 21, 22, 23, 24, 25, 26, 27],
                absent: [6, 13, 20],
                leave: [28],
            },
            {
                studentId: "STU-002",
                roll: 2,
                studentName: "Karim Hasan",
                present: [1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 15, 16, 17, 18, 19, 20, 22, 23, 24, 25, 26],
                absent: [7, 14, 21],
                leave: [27, 28],
            },
        ],
    },

    // February 2026 - Payra
    {
        section: "Payra",
        month: "February",
        year: 2026,
        students: [
            {
                studentId: "STU-005",
                roll: 1,
                studentName: "Sakib Hossain",
                present: [1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 15, 16, 17, 18, 19, 20, 22, 23, 24, 25, 26],
                absent: [7, 14, 21],
                leave: [27, 28],
            },
            {
                studentId: "STU-006",
                roll: 2,
                studentName: "Mim Akter",
                present: [1, 2, 3, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 16, 17, 19, 20, 21, 22, 24, 25, 26],
                absent: [4, 11, 18],
                leave: [23, 27, 28],
            },
        ],
    },

    // March 2026 - Doyel
    {
        section: "Doyel",
        month: "March",
        year: 2026,
        students: [
            {
                studentId: "STU-001",
                roll: 1,
                studentName: "Rahim Ahmed",
                present: [1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 14, 15, 16, 17, 18, 19, 21, 22, 23, 24, 25, 26, 28, 29, 30],
                absent: [6, 13, 20, 27],
                leave: [31],
            },
            {
                studentId: "STU-002",
                roll: 2,
                studentName: "Karim Hasan",
                present: [1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 15, 16, 17, 18, 19, 20, 22, 23, 24, 25, 26, 27, 29, 30],
                absent: [7, 14, 21, 28],
                leave: [31],
            },
        ],
    },

    // March 2026 - Payra
    {
        section: "Payra",
        month: "March",
        year: 2026,
        students: [
            {
                studentId: "STU-005",
                roll: 1,
                studentName: "Sakib Hossain",
                present: [1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 15, 16, 17, 18, 19, 20, 22, 23, 24, 25, 26, 27, 29, 30],
                absent: [7, 14, 21, 28],
                leave: [31],
            },
            {
                studentId: "STU-006",
                roll: 2,
                studentName: "Mim Akter",
                present: [1, 2, 3, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 16, 17, 19, 20, 21, 22, 24, 25, 26, 28, 29, 30],
                absent: [4, 11, 18, 27],
                leave: [31],
            },
        ],
    },
];