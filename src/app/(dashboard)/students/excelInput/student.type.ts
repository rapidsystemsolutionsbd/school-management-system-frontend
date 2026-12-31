import { ICreateBulkStudentRequest } from "../registration/student.types";

export interface ICreateExcelStudentRequest
    extends Omit<ICreateBulkStudentRequest, "students"> {
    file: File;
}