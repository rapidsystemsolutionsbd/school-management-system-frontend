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
import { ACCESS_CODES } from "@/features/access/access.codes";

export interface MenuItem {
    title: string;
    href?: string;
    icon: LucideIcon;
    children?: MenuItem[];
    /** Shown only to users with this code, or to super admins. */
    access?: { code?: string; superAdmin?: boolean };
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
        title: "Access Management",
        icon: ShieldCheck,
        children: [
            {
                title: "Users",
                href: "/users",
                icon: UserRound,
                access: { code: ACCESS_CODES.viewUsers },
            },
            {
                title: "Roles",
                href: "/users/roles",
                icon: ShieldCheck,
                access: { code: ACCESS_CODES.viewRoles },
            },
            {
                title: "Custom Permissions",
                href: "/users/permissions",
                icon: CheckCircle2,
                access: { superAdmin: true },
            },
            {
                title: "Endpoint Permissions",
                href: "/users/endpoint-permission",
                icon: Network,
                access: { superAdmin: true },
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