import { BarChart3, BookOpen, CalendarCheck, ClipboardList, GraduationCap, LayoutDashboard, Settings, UserRound, Wallet, type LucideIcon } from "lucide-react";

export interface MenuItem {
    title: string;
    href?: string;
    icon: LucideIcon;
    children?: MenuItem[];
}

export const mainMenuItems: MenuItem[] = [
    {
        title: "Dashboard",
        href: "/",
        icon: LayoutDashboard,
    },
    {
        title: "Admisson",
        icon: UserRound,
        children: [
            {
                title: "Registration Form",
                href: "/admission",
                icon: UserRound,
            },
            {
                title: "Admission Test Marks",
                href: "/admission/test-marks",
                icon: UserRound,
            },
            {
                title: "Admission Configuration",
                href: "/admission/admission-configuration",
                icon: UserRound,
            },
        ],
    },
    {
        title: "Configuration",
        icon: UserRound,
        children: [
            {
                title: "Year",
                href: "/configuration/year-config",
                icon: UserRound,
            },
            {
                title: "Version",
                href: "/configuration/version-config",
                icon: UserRound,
            },
            {
                title: "Class",
                href: "/configuration/class-config",
                icon: UserRound,
            },
            {
                title: "Section",
                href: "/configuration/section-config",
                icon: UserRound,
            },
            {
                title: "Shift",
                href: "/configuration/shift-config",
                icon: UserRound,
            },
            {
                title: "Group",
                href: "/configuration/group-config",
                icon: UserRound,
            },
        ],
    },

    {
        title: "Students",
        href: "/students",
        icon: GraduationCap,
    },

    {
        title: "Teachers",
        href: "/teachers",
        icon: UserRound,
    },

    {
        title: "Classes",
        href: "/classes",
        icon: BookOpen,
    },

    {
        title: "Attendance",
        href: "/attendance",
        icon: CalendarCheck,
    },

    {
        title: "Exams",
        href: "/exams",
        icon: ClipboardList,
    },

    {
        title: "Fees",
        href: "/fees",
        icon: Wallet,
    },

    {
        title: "Reports",
        href: "/reports",
        icon: BarChart3,
    },
    {
        title: "Tenant",
        href: "/tenants",
        icon: BarChart3,
    },

    // =========================
    // User
    // =========================
    {
        title: "Users",
        icon: UserRound,
        children: [
            {
                title: "All Users",
                href: "/users",
                icon: UserRound,
            },
            {
                title: "Roles",
                href: "/users/roles",
                icon: UserRound,
            },
            {
                title: "Permissions",
                href: "/users/permissions",
                icon: UserRound,
            },
            {
                title: "User Roles",
                href: "/users/user-roles",
                icon: UserRound,
            },
            {
                title: "User Permissions",
                href: "/users/user-permission",
                icon: UserRound,
            },
            {
                title: "Endpoint Permissions",
                href: "/users/endpoint-permission",
                icon: UserRound,
            },
        ],
    },
];

export const systemMenuItems: MenuItem[] = [
    {
        title: "Settings",
        href: "/settings",
        icon: Settings,
    },
];
