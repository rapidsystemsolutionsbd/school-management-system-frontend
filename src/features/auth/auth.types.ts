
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
    instituteName: string;
    isSuperAdmin: boolean;
    location: string;
    logo: string;
    name: string;
    plan: string;
    subdomain: string;
    tenantId: string
}

export interface ILoginRequest {
    email: string;
    password: string;
    remember?: boolean;
}

export interface IAuthResponse {
    accessToken?: string;
    message: string;
    items: {
        user: IUser;
    }
}

export interface IAuthState {
    user: IUser | null;
    isAuthenticated: boolean;
}
