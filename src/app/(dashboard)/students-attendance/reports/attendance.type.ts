export interface IAttdendanceRequest {
    year: string;
    section: string | string[];
    months: string;
}

interface IAttendanceStudent {
    studentId: string,
    roll: number,
    studentName: string

}

export interface IBlankAttdendanceResponse {
    "section": string,
    "students": IAttendanceStudent[]

}

export interface IAttendanceBlankRow extends IAttendanceStudent {
    [key: string]: string | number;
}