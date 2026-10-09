import { ArrowUpRight, BookOpen, CalendarCheck, GraduationCap, MoreHorizontal, UserPlus, UserRound, Users } from "lucide-react";

import { DashboardLayout } from "@/components/dashboard";

const stats = [
    {
        title: "Total Students",
        value: "1,248",
        change: "+12.5%",
        label: "from last month",
        icon: GraduationCap,
        iconClass: "bg-primary-50 text-primary",
    },
    {
        title: "Total Teachers",
        value: "86",
        change: "+4.2%",
        label: "from last month",
        icon: UserRound,
        iconClass: "bg-success-50 text-success",
    },
    {
        title: "Total Classes",
        value: "32",
        change: "+2",
        label: "new this year",
        icon: BookOpen,
        iconClass: "bg-info-50 text-info",
    },
    {
        title: "Attendance",
        value: "94.2%",
        change: "+2.4%",
        label: "from yesterday",
        icon: CalendarCheck,
        iconClass: "bg-warning-50 text-warning",
    },
];

const activities = [
    {
        title: "New student admitted",
        description: "Rahim Ahmed joined Class 8",
        time: "10 min ago",
        icon: UserPlus,
    },
    {
        title: "Attendance completed",
        description: "Class 9 - Section A",
        time: "32 min ago",
        icon: CalendarCheck,
    },
    {
        title: "Teacher profile updated",
        description: "Mr. Hasan updated his profile",
        time: "1 hour ago",
        icon: UserRound,
    },
    {
        title: "New class created",
        description: "Class 7 - Section B",
        time: "2 hours ago",
        icon: BookOpen,
    },
];

export default function HomePage() {
    return (
        <div className="space-y-8">
            {/* Welcome */}
            <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <p className="text-primary mb-1 text-sm font-medium">Thursday, September 24, 2026</p>

                    <h1 className="text-foreground text-2xl font-bold tracking-tight sm:text-3xl">
                        Good evening, Admin
                        <span className="ml-2">👋</span>
                    </h1>

                    <p className="text-muted mt-2 text-sm">Here&apos;s what&apos;s happening at your school today.</p>
                </div>

                <button
                    type="button"
                    className="bg-primary text-primary-foreground hover:bg-primary-hover inline-flex h-10 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold shadow-sm transition-all hover:shadow-md"
                >
                    <UserPlus className="size-4" />
                    Add Student
                </button>
            </section>

            {/* Stats */}
            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div key={stat.title} className="group border-border bg-card rounded-2xl border p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
                            <div className="flex items-start justify-between">
                                <div className={`flex size-11 items-center justify-center rounded-xl ${stat.iconClass}`}>
                                    <Icon className="size-5" />
                                </div>

                                <button type="button" className="text-muted hover:bg-muted-background rounded-lg p-1.5 opacity-0 transition-opacity group-hover:opacity-100">
                                    <MoreHorizontal className="size-4" />
                                </button>
                            </div>

                            <p className="text-muted mt-5 text-sm font-medium">{stat.title}</p>

                            <div className="mt-1 flex items-end gap-3">
                                <h2 className="text-card-foreground text-2xl font-bold tracking-tight">{stat.value}</h2>

                                <span className="text-success mb-1 inline-flex items-center gap-0.5 text-xs font-semibold">
                                    <ArrowUpRight className="size-3" />
                                    {stat.change}
                                </span>
                            </div>

                            <p className="text-muted mt-1 text-xs">{stat.label}</p>
                        </div>
                    );
                })}
            </section>

            {/* Main Grid */}
            <section className="grid gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(320px,1fr)]">
                {/* Attendance */}
                <div className="border-border bg-card rounded-2xl border shadow-sm">
                    <div className="border-border flex items-center justify-between border-b px-5 py-4 sm:px-6">
                        <div>
                            <h2 className="text-card-foreground font-semibold">Attendance Overview</h2>

                            <p className="text-muted mt-1 text-xs">Student attendance for this week</p>
                        </div>

                        <select className="border-border bg-background text-foreground focus:border-primary rounded-lg border px-3 py-2 text-xs font-medium outline-none">
                            <option>This Week</option>
                            <option>This Month</option>
                        </select>
                    </div>

                    <div className="p-5 sm:p-6">
                        <div className="grid grid-cols-3 gap-3">
                            <div className="bg-success-50 rounded-xl p-4">
                                <p className="text-muted text-xs">Present</p>

                                <p className="text-success mt-1 text-xl font-bold">1,176</p>
                            </div>

                            <div className="bg-warning-50 rounded-xl p-4">
                                <p className="text-muted text-xs">Late</p>

                                <p className="text-warning mt-1 text-xl font-bold">42</p>
                            </div>

                            <div className="bg-danger-50 rounded-xl p-4">
                                <p className="text-muted text-xs">Absent</p>

                                <p className="text-danger mt-1 text-xl font-bold">30</p>
                            </div>
                        </div>

                        {/* Chart Placeholder */}
                        <div className="border-border mt-8 flex h-52 items-end gap-3 border-b px-2">
                            {[55, 72, 64, 86, 78, 92, 82].map((height, index) => (
                                <div key={index} className="group flex flex-1 flex-col items-center gap-2">
                                    <div
                                        className="bg-primary-100 group-hover:bg-primary w-full max-w-10 rounded-t-lg transition-colors"
                                        style={{
                                            height: `${height}%`,
                                        }}
                                    />

                                    <span className="text-muted text-[10px]">{["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"][index]}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="border-border bg-card rounded-2xl border shadow-sm">
                    <div className="border-border border-b px-5 py-4">
                        <h2 className="text-card-foreground font-semibold">Quick Actions</h2>

                        <p className="text-muted mt-1 text-xs">Frequently used actions</p>
                    </div>

                    <div className="grid gap-2 p-4">
                        {[
                            {
                                title: "Add New Student",
                                icon: UserPlus,
                                color: "primary",
                            },
                            {
                                title: "Add New Teacher",
                                icon: UserRound,
                                color: "success",
                            },
                            {
                                title: "Mark Attendance",
                                icon: CalendarCheck,
                                color: "warning",
                            },
                            {
                                title: "Manage Classes",
                                icon: BookOpen,
                                color: "info",
                            },
                        ].map((action) => {
                            const Icon = action.icon;

                            return (
                                <button key={action.title} type="button" className="group hover:bg-muted-background flex items-center gap-3 rounded-xl p-3 text-left transition-colors">
                                    <div className={`flex size-10 items-center justify-center rounded-xl bg-${action.color}-50 text-${action.color}`}>
                                        <Icon className="size-4" />
                                    </div>

                                    <div className="flex-1">
                                        <p className="text-foreground text-sm font-medium">{action.title}</p>

                                        <p className="text-muted text-xs">Open module</p>
                                    </div>

                                    <ArrowUpRight className="text-muted size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </button>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Recent Activity */}
            <section className="border-border bg-card rounded-2xl border shadow-sm">
                <div className="border-border flex items-center justify-between border-b px-5 py-4 sm:px-6">
                    <div>
                        <h2 className="text-card-foreground font-semibold">Recent Activity</h2>

                        <p className="text-muted mt-1 text-xs">Latest activity across your school</p>
                    </div>

                    <button type="button" className="text-primary hover:text-primary-hover text-xs font-semibold">
                        View all
                    </button>
                </div>

                <div className="divide-border divide-y">
                    {activities.map((activity) => {
                        const Icon = activity.icon;

                        return (
                            <div key={activity.title} className="flex items-center gap-4 px-5 py-4 sm:px-6">
                                <div className="bg-primary-50 text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
                                    <Icon className="size-4" />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <p className="text-foreground text-sm font-medium">{activity.title}</p>

                                    <p className="text-muted mt-0.5 truncate text-xs">{activity.description}</p>
                                </div>

                                <span className="text-muted shrink-0 text-xs">{activity.time}</span>
                            </div>
                        );
                    })}
                </div>
            </section>
        </div>
    );
}
