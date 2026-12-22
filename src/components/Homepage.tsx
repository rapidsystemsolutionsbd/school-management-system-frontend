
import Link from "next/link";
import {
    ArrowRight,
    GraduationCap,
    Users,
    BookOpen,
    CalendarCheck,
    Wallet,
    BarChart3,
    ShieldCheck,
    Cloud,
    Smartphone,
    CheckCircle2,
    Building2,
    Globe2,
    Layers3,
    Sparkles,
} from "lucide-react";

const features = [
    {
        icon: Users,
        title: "Student Management",
        description:
            "Manage student profiles, admissions, registrations, academic records and student information from one place.",
    },
    {
        icon: GraduationCap,
        title: "Academic Management",
        description:
            "Organize classes, sections, groups, academic sessions, subjects and examination activities effortlessly.",
    },
    {
        icon: CalendarCheck,
        title: "Attendance Management",
        description:
            "Track daily student and teacher attendance with organized records and easy reporting.",
    },
    {
        icon: Wallet,
        title: "Fee Management",
        description:
            "Manage fee structures, student payments, dues, collections and financial transactions.",
    },
    {
        icon: BookOpen,
        title: "Examination Management",
        description:
            "Manage examinations, marks, results and academic performance efficiently.",
    },
    {
        icon: BarChart3,
        title: "Reports & Analytics",
        description:
            "Get meaningful insights into school operations with organized reports and dashboards.",
    },
];

const benefits = [
    "Dedicated school subdomain",
    "Centralized school management",
    "Secure access and user permissions",
    "Organized academic records",
    "Easy-to-use administration dashboard",
    "Accessible from anywhere",
];

const dashboardItems = [
    { label: "Students", value: "Student Management", icon: Users },
    { label: "Academics", value: "Class Management", icon: BookOpen },
    { label: "Attendance", value: "Daily Records", icon: CalendarCheck },
    { label: "Accounts", value: "Fee Management", icon: Wallet },
];

const steps = [
    {
        number: "01",
        icon: Building2,
        title: "Register Your School",
        description:
            "Contact Ediniq and share your institution's basic information.",
    },
    {
        number: "02",
        icon: Layers3,
        title: "Get Your School Portal",
        description:
            "Your institution receives its own dedicated online subdomain.",
    },
    {
        number: "03",
        icon: GraduationCap,
        title: "Start Managing",
        description:
            "Set up academic information and manage your school digitally.",
    },
];

export default function HomePage() {
    return (
        <main className="min-h-screen overflow-hidden bg-[#0B1120] text-slate-100">

            {/* Navbar */}
            <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#0B1120]/90 backdrop-blur-xl">
                <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">

                    <Link href="/" className="flex items-center gap-2.5">
                        <div className="flex size-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
                            <GraduationCap size={25} />
                        </div>

                        <span className="text-2xl font-extrabold tracking-tight text-white">
                            edi<span className="text-blue-500">niq</span>
                        </span>
                    </Link>

                    <div className="hidden items-center gap-8 text-sm font-medium text-slate-400 md:flex">
                        <a href="#features" className="transition hover:text-blue-400">
                            Features
                        </a>
                        <a href="#about" className="transition hover:text-blue-400">
                            About
                        </a>
                        <a href="#how-it-works" className="transition hover:text-blue-400">
                            How It Works
                        </a>
                        <a href="#contact" className="transition hover:text-blue-400">
                            Contact
                        </a>
                    </div>

                    <div className="flex items-center gap-3">
                        <a
                            href="https://admin.ediniq.com"
                            className="hidden text-sm font-semibold text-slate-300 transition hover:text-blue-400 sm:block"
                        >
                            Admin Login
                        </a>

                        <a
                            href="#contact"
                            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
                        >
                            Get Started
                        </a>
                    </div>
                </nav>
            </header>

            {/* Hero */}
            <section className="relative isolate">
                <div className="absolute inset-0 -z-10 bg-linear-to-br from-blue-950/40 via-[#0B1120] to-indigo-950/30" />

                <div className="absolute -right-40 -top-40 -z-10 size-125 rounded-full bg-blue-600/10 blur-3xl" />

                <div className="absolute -bottom-40 -left-40 -z-10 size-100 rounded-full bg-indigo-600/10 blur-3xl" />

                <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 py-24 lg:grid-cols-2 lg:px-8 lg:py-32">

                    <div>
                        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-400">
                            <Sparkles size={16} />
                            Smarter School Management Starts Here
                        </div>

                        <h1 className="text-4xl leading-[1.15] font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                            Empowering Schools with{" "}
                            <span className="bg-linear-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                                Digital Excellence.
                            </span>
                        </h1>

                        <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">
                            Simplify your school operations with Ediniq.
                            Manage students, academics, attendance, fees and
                            administration through one powerful platform.
                        </p>

                        <div className="mt-9 flex flex-wrap gap-4">
                            <a
                                href="#contact"
                                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-500"
                            >
                                Get Started
                                <ArrowRight size={19} />
                            </a>

                            <a
                                href="#features"
                                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/50 px-7 py-4 font-semibold text-slate-200 transition hover:border-blue-500/50 hover:text-blue-400"
                            >
                                Explore Features
                            </a>
                        </div>

                        <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-400">
                            <span className="flex items-center gap-2">
                                <CheckCircle2 size={17} className="text-green-500" />
                                Centralized Management
                            </span>

                            <span className="flex items-center gap-2">
                                <CheckCircle2 size={17} className="text-green-500" />
                                Dedicated School Portals
                            </span>
                        </div>
                    </div>

                    {/* Dashboard Preview */}
                    <div className="relative">
                        <div className="absolute -inset-5 rounded-3xl bg-blue-600/10 blur-3xl" />

                        <div className="relative overflow-hidden rounded-2xl border border-slate-700/80 bg-[#111827] shadow-2xl shadow-black/40">

                            <div className="flex items-center justify-between border-b border-slate-800 px-6 py-5">
                                <div className="flex items-center gap-3">
                                    <div className="flex size-9 items-center justify-center rounded-lg bg-blue-600 text-white">
                                        <GraduationCap size={21} />
                                    </div>

                                    <div>
                                        <p className="font-bold text-white">
                                            School Dashboard
                                        </p>
                                        <p className="text-xs text-slate-500">
                                            Academic Overview
                                        </p>
                                    </div>
                                </div>

                                <span className="rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1 text-xs font-semibold text-green-400">
                                    ● Online
                                </span>
                            </div>

                            <div className="grid grid-cols-2 gap-4 p-6">
                                {dashboardItems.map((item) => {
                                    const Icon = item.icon;

                                    return (
                                        <div
                                            key={item.label}
                                            className="rounded-xl border border-slate-700/70 bg-[#172033] p-5 transition hover:border-blue-500/40"
                                        >
                                            <div className="mb-4 flex size-10 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                                                <Icon size={21} />
                                            </div>

                                            <p className="text-sm font-semibold text-slate-200">
                                                {item.label}
                                            </p>

                                            <p className="mt-1 text-xs text-slate-500">
                                                {item.value}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="mx-6 mb-6 rounded-xl border border-blue-400/10 bg-linear-to-r from-blue-700 to-indigo-700 p-5">
                                <p className="text-sm font-medium text-blue-100">
                                    Your School. Your Digital Space.
                                </p>

                                <p className="mt-2 text-xl font-bold text-white">
                                    Everything in one platform.
                                </p>

                                <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/20">
                                    <div className="h-full w-3/4 rounded-full bg-blue-200" />
                                </div>
                            </div>
                        </div>

                        <div className="absolute -bottom-7 -left-7 hidden items-center gap-3 rounded-xl border border-slate-700 bg-[#172033] p-4 shadow-xl shadow-black/30 sm:flex">
                            <div className="flex size-11 items-center justify-center rounded-full bg-green-500/10 text-green-400">
                                <ShieldCheck size={23} />
                            </div>

                            <div>
                                <p className="text-sm font-bold text-white">
                                    Secure Platform
                                </p>
                                <p className="text-xs text-slate-400">
                                    Dedicated school access
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section id="features" className="scroll-mt-20 border-t border-slate-800/60 py-24">
                <div className="mx-auto max-w-7xl px-5 lg:px-8">

                    <div className="mx-auto max-w-2xl text-center">
                        <span className="text-sm font-bold tracking-widest text-blue-400 uppercase">
                            Powerful Features
                        </span>

                        <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                            Everything Your School Needs
                        </h2>

                        <p className="mt-5 leading-7 text-slate-400">
                            One integrated platform to simplify everyday
                            educational administration and help your institution
                            operate more efficiently.
                        </p>
                    </div>

                    <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {features.map((feature) => {
                            const Icon = feature.icon;

                            return (
                                <div
                                    key={feature.title}
                                    className="group rounded-2xl border border-slate-800 bg-[#111827] p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-[#172033] hover:shadow-xl hover:shadow-blue-950/20"
                                >
                                    <div className="flex size-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition group-hover:bg-blue-600 group-hover:text-white">
                                        <Icon size={24} />
                                    </div>

                                    <h3 className="mt-6 text-lg font-bold text-white">
                                        {feature.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-slate-400">
                                        {feature.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* About */}
            <section id="about" className="scroll-mt-20 border-y border-slate-800/60 bg-[#111827] py-24">
                <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2 lg:px-8">

                    <div>
                        <span className="text-sm font-bold tracking-widest text-blue-400 uppercase">
                            Why Ediniq
                        </span>

                        <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                            A Smarter Way to Manage Your Institution
                        </h2>

                        <p className="mt-6 leading-8 text-slate-400">
                            Every educational institution deserves a reliable
                            digital management system. Ediniq brings essential
                            school operations together in a centralized,
                            organized and accessible environment.
                        </p>

                        <div className="mt-8 grid gap-4 sm:grid-cols-2">
                            {benefits.map((benefit) => (
                                <div
                                    key={benefit}
                                    className="flex items-start gap-3 text-sm font-medium text-slate-300"
                                >
                                    <CheckCircle2
                                        size={19}
                                        className="mt-0.5 shrink-0 text-blue-400"
                                    />
                                    {benefit}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-5">
                        <div className="rounded-2xl border border-blue-500/20 bg-blue-600 p-7 shadow-lg shadow-blue-950/20">
                            <Globe2 size={32} className="text-blue-100" />

                            <h3 className="mt-7 text-xl font-bold text-white">
                                Dedicated Portal
                            </h3>

                            <p className="mt-3 text-sm leading-6 text-blue-100">
                                Each institution gets its own unique online
                                address.
                            </p>
                        </div>

                        <div className="mt-10 rounded-2xl border border-slate-700 bg-[#172033] p-7">
                            <Cloud size={32} className="text-blue-400" />

                            <h3 className="mt-7 text-xl font-bold text-white">
                                Cloud Based
                            </h3>

                            <p className="mt-3 text-sm leading-6 text-slate-400">
                                Access your school management system online.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-slate-700 bg-[#172033] p-7">
                            <Smartphone size={32} className="text-blue-400" />

                            <h3 className="mt-7 text-xl font-bold text-white">
                                Easy Access
                            </h3>

                            <p className="mt-3 text-sm leading-6 text-slate-400">
                                Manage your institution across devices.
                            </p>
                        </div>

                        <div className="mt-10 rounded-2xl border border-indigo-500/20 bg-indigo-600 p-7">
                            <ShieldCheck size={32} className="text-indigo-100" />

                            <h3 className="mt-7 text-xl font-bold text-white">
                                Controlled Access
                            </h3>

                            <p className="mt-3 text-sm leading-6 text-indigo-100">
                                Organized user roles and permissions.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* How it works */}
            <section id="how-it-works" className="scroll-mt-20 py-24">
                <div className="mx-auto max-w-7xl px-5 lg:px-8">

                    <div className="mx-auto max-w-2xl text-center">
                        <span className="text-sm font-bold tracking-widest text-blue-400 uppercase">
                            Simple Process
                        </span>

                        <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                            Get Your School Online
                        </h2>

                        <p className="mt-5 text-slate-400">
                            Start managing your institution digitally with a
                            dedicated school portal.
                        </p>
                    </div>

                    <div className="mt-16 grid gap-10 md:grid-cols-3">
                        {steps.map((step) => {
                            const Icon = step.icon;

                            return (
                                <div key={step.number} className="text-center">
                                    <div className="mx-auto flex size-16 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
                                        <Icon size={30} />
                                    </div>

                                    <span className="mt-5 block text-xs font-bold tracking-widest text-blue-400">
                                        STEP {step.number}
                                    </span>

                                    <h3 className="mt-3 text-xl font-bold text-white">
                                        {step.title}
                                    </h3>

                                    <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-slate-400">
                                        {step.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section id="contact" className="scroll-mt-20 px-5 pb-24 lg:px-8">
                <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-blue-500/20 bg-linear-to-br from-blue-950 via-blue-900 to-indigo-950 px-7 py-16 text-center sm:px-16">

                    <div className="absolute -right-20 -top-32 size-80 rounded-full bg-blue-500/10 blur-3xl" />

                    <div className="absolute -bottom-32 -left-20 size-80 rounded-full bg-indigo-500/10 blur-3xl" />

                    <div className="relative">
                        <span className="text-sm font-semibold tracking-widest text-blue-300 uppercase">
                            Let&apos;s Build Better Schools
                        </span>

                        <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                            Ready to Take Your School to the Next Level?
                        </h2>

                        <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-300">
                            Bring your school&apos;s academic and administrative
                            activities together with Ediniq.
                        </p>

                        <a
                            href="mailto:info@ediniq.com"
                            className="mt-9 inline-flex items-center gap-2 rounded-xl bg-blue-500 px-7 py-4 font-bold text-white shadow-lg shadow-blue-950/30 transition hover:-translate-y-0.5 hover:bg-blue-400"
                        >
                            Contact Our Team
                            <ArrowRight size={19} />
                        </a>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-slate-800 bg-[#080D19]">
                <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">

                    <div className="grid gap-10 md:grid-cols-3">

                        <div>
                            <Link href="/" className="flex items-center gap-2.5">
                                <div className="flex size-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                                    <GraduationCap size={24} />
                                </div>

                                <span className="text-2xl font-extrabold text-white">
                                    edi<span className="text-blue-500">niq</span>
                                </span>
                            </Link>

                            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
                                Empowering educational institutions through
                                smarter digital school management solutions.
                            </p>
                        </div>

                        <div>
                            <h3 className="font-bold text-white">
                                Quick Links
                            </h3>

                            <div className="mt-5 flex flex-col gap-3 text-sm text-slate-400">
                                <a href="#features" className="transition hover:text-blue-400">
                                    Features
                                </a>

                                <a href="#about" className="transition hover:text-blue-400">
                                    About Ediniq
                                </a>

                                <a href="#how-it-works" className="transition hover:text-blue-400">
                                    How It Works
                                </a>

                                <a href="#contact" className="transition hover:text-blue-400">
                                    Contact
                                </a>
                            </div>
                        </div>

                        <div>
                            <h3 className="font-bold text-white">
                                Platform
                            </h3>

                            <div className="mt-5 flex flex-col gap-3 text-sm text-slate-400">
                                <a
                                    href="https://admin.ediniq.com"
                                    className="transition hover:text-blue-400"
                                >
                                    Admin Dashboard
                                </a>

                                <span>Dedicated School Portals</span>
                                <span>Academic Management</span>
                                <span>Institution Management</span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-12 flex flex-col justify-between gap-4 border-t border-slate-800 pt-7 text-sm text-slate-500 sm:flex-row">
                        <p>
                            © {new Date().getFullYear()} Ediniq. All rights reserved.
                        </p>

                        <p>
                            Built for smarter education.
                        </p>
                    </div>
                </div>
            </footer>
        </main>
    );
}
