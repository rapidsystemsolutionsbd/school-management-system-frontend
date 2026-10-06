import {
    BarChart3,
    BookOpen,
    CalendarCheck,
    ClipboardList,
    GraduationCap,
    LayoutDashboard,
    Settings,
    UserRound,
    Wallet,
    type LucideIcon,
} from "lucide-react";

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
                title: "Roles & Permissions",
                href: "/users/roles",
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