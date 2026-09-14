export type UserRole =
    | "SUPER_ADMIN"
    | "ADMIN"
    | "TEACHER"
    | "STUDENT"
    | "PARENT";

export interface IUser {
    id: string;
    name: string;
    email: string;
    role: UserRole;
}

export interface ILoginRequest {
    email: string;
    password: string;
}

export interface ILoginResponse {
    accessToken: string;
    user: IUser;
}