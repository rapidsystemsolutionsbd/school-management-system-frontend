
export type UserRole =
    | "SUPER_ADMIN"
    | "ADMIN"
    | "TEACHER"
    | "STUDENT"
    | "PARENT";

export interface IUser {
    id: string;
    fullName: string;
    email: string;
    role: UserRole;
}

export interface ILoginRequest {
    email: string;
    password: string;
    remember?: boolean;
}

export interface IAuthResponse {
    accessToken?: string;
    user: IUser;
}

export interface IAuthState {
    user: IUser | null;
    isAuthenticated: boolean;
}
