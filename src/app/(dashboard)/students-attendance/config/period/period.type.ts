import { IPeriodForm } from "./period.schema";



export interface IPeriod extends Omit<IPeriodForm, "sl"> {
    id: string;
    sl: number;
    createdAt?: string;
    updatedAt?: string;
}
