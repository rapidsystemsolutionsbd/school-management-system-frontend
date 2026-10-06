export interface IUserRole {
    id: string;
    name: string;
}

export interface IUserForm {
    tenantId: string;
    username: string;
    email: string;
    firstName: string;
    lastName: string;
    isActive: boolean;
    password?: string;
}

export interface IUser extends Omit<IUserForm, "password"> {
    id: string;
    roles?: IUserRole[];
    createdAt?: string;
    updatedAt?: string;
}