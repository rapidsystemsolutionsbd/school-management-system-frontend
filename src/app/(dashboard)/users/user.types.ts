import type { UserFormValues } from "./user.schema";

export interface IUserRole {
    id: string;
    name: string;
}

export type IUserForm = UserFormValues;

export interface IUser extends Omit<IUserForm, "password"> {
    id: string;
    roles?: IUserRole[];
    createdAt?: string;
    updatedAt?: string;
}
