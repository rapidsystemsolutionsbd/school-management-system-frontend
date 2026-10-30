export interface IAttendanceRequest {
    year: string;
    section: string | string[];
    months: string;
}

export interface IAttendanceStudent {
    studentId: string;
    roll: number;
    studentName: string;
}

export interface IBlankAttdendanceResponse {
    section: string;
    students: IAttendanceStudent[];
}

export interface IAttendanceStudentMonthlyReports
    extends IAttendanceStudent {
    present: number[];
    absent: number[];
    leave: number[];
}

export interface IMonthlyAttdendanceResponse {
    section: string;
    month: string;
    year: number;
    students: IAttendanceStudentMonthlyReports[];
}

export interface IAttendanceBlankRow extends IAttendanceStudent {
    [key: string]: string | number;
}

export interface IMonthlyAttendancePdfStudent {
    studentId: string;
    roll: number;
    studentName: string;
    present: number[];
    absent: number[];
    leave: number[];
}

export interface IMonthlyAttendancePdfSection {
    section: string;
    students: IMonthlyAttendancePdfStudent[];
}

export interface IMonthlyAttendancePdfConfig {
    year: number;
    month: string;
    sections: IMonthlyAttendancePdfSection[];
    action?: "download" | "print";
}