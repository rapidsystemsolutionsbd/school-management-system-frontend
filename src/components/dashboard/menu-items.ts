import {
    BarChart3,
    BookOpen,
    CalendarCheck,
    CalendarDays,
    CheckCircle2,
    ClipboardList,
    GraduationCap,
    LayoutDashboard,
    Layers3,
    Settings,
    ShieldCheck,
    UserRound,
    Users,
    Wallet,
    FileText,
    ClipboardCheck,
    School,
    Network,
    BookMarked,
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
        title: "Admission",
        icon: GraduationCap,
        children: [
            {
                title: "Registration Form",
                href: "/admission",
                icon: FileText,
            },
            {
                title: "Admission Test Marks",
                href: "/admission/test-marks",
                icon: ClipboardCheck,
            },
            {
                title: "Admission Configuration",
                href: "/admission/admission-configuration",
                icon: Settings,
            },
        ],
    },
    {
        title: "Configuration",
        icon: Settings,
        children: [
            {
                title: "Year Setup",
                href: "/configuration/year-setup",
                icon: CalendarDays,
            },
            {
                title: "Version Setup",
                href: "/configuration/version-setup",
                icon: BookMarked,
            },
            {
                title: "Shift Setup",
                href: "/configuration/shift-setup",
                icon: CalendarCheck,
            },
            {
                title: "Class Setup",
                href: "/configuration/class-setup",
                icon: School,
            },
            {
                title: "Section Setup",
                href: "/configuration/section-setup",
                icon: Layers3,
            },
            {
                title: "Group Setup",
                href: "/configuration/group-setup",
                icon: Network,
            },
            {
                title: "Class Config",
                href: "/configuration/class-config",
                icon: School,
            },
            {
                title: "Group Config",
                href: "/configuration/group-config",
                icon: Network,
            },
        ],
    },
    {
        title: "Students",
        icon: GraduationCap,
        children: [
            {
                title: "Registration",
                href: "/students/registration",
                icon: GraduationCap,
            },
            {
                title: "Registration by Excel",
                href: "/students/excelInput",
                icon: GraduationCap,
            },
            {
                title: "Update",
                href: "/students/update",
                icon: FileText,
            },
            {
                title: "Reports",
                href: "/students/reports",
                icon: FileText,
            },
        ],
    },
    {
        title: "Students Attendance",
        icon: GraduationCap,
        children: [
            {
                title: "Configuration",
                href: "/students-attendance/config",
                icon: GraduationCap,
            },
            {
                title: "Take",
                href: "/students-attendance/take",
                icon: FileText,
            },
            {
                title: "Update",
                href: "/students-attendance/update",
                icon: FileText,
            },
            {
                title: "Reports",
                href: "/students-attendance/reports",
                icon: FileText,
            },
        ],
    },
    {
        title: "Accounts",
        icon: GraduationCap,
        children: [
            {
                title: "Setup",
                href: "/accounts/setup",
                icon: GraduationCap,
            },
            {
                title: "Configuration",
                href: "/accounts/config",
                icon: FileText,
            },
            {
                title: "Fee Collection",
                href: "/accounts/fee-collection",
                icon: FileText,
            },

            {
                title: "Reports",
                href: "/accounts/reports",
                icon: FileText,
            },
        ],
    },
    {
        title: "Teachers",
        href: "/teachers",
        icon: Users,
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
        icon: Network,
    },
    {
        title: "Users",
        icon: Users,
        children: [
            {
                title: "All Users",
                href: "/users",
                icon: UserRound,
            },
            {
                title: "Roles",
                href: "/users/roles",
                icon: ShieldCheck,
            },
            {
                title: "Permissions",
                href: "/users/permissions",
                icon: CheckCircle2,
            },
            {
                title: "User Roles",
                href: "/users/user-roles",
                icon: UserRound,
            },
            {
                title: "User Permissions",
                href: "/users/user-permission",
                icon: ShieldCheck,
            },
            {
                title: "Endpoint Permissions",
                href: "/users/endpoint-permission",
                icon: Network,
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