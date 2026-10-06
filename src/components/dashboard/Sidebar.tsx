"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

import {
    ChevronDown,
    GraduationCap,
    X,
} from "lucide-react";

import { cn } from "@/lib/utils";
import {
    mainMenuItems,
    MenuItem,
    systemMenuItems,
} from "./menu-items";

interface SidebarProps {
    open: boolean;
    onClose: () => void;
}

export function Sidebar({
    open,
    onClose,
}: SidebarProps) {
    const pathname = usePathname();

    /*
     * Only one dropdown can be open at a time.
     */
    const [openDropdown, setOpenDropdown] =
        React.useState<string | null>(null);

    const isActive = (
        href?: string,
        exact = false,
    ) => {
        if (!href) {
            return false;
        }

        if (href === "/") {
            return pathname === "/";
        }

        if (exact) {
            return pathname === href;
        }

        return (
            pathname === href ||
            pathname.startsWith(`${href}/`)
        );
    };

    // const hasActiveChild = (
    //     children?: typeof mainMenuItems,
    // ) => {
    //     if (!children) {
    //         return false;
    //     }

    //     return children.some((child) =>
    //         isActive(child.href),
    //     );
    // };
    const hasActiveChild = (
        children?: MenuItem[],
    ) => {
        if (!children) {
            return false;
        }

        return children.some((child) =>
            isActive(child.href, true),
        );
    };

    /*
     * Open / close dropdown.
     *
     * Clicking another dropdown automatically
     * closes the previous one.
     */
    const handleDropdownToggle = (
        title: string,
    ) => {
        setOpenDropdown((current) =>
            current === title ? null : title,
        );
    };

    return (
        <>
            {/* =========================
                Mobile Overlay
            ========================== */}
            {open && (
                <button
                    type="button"
                    aria-label="Close sidebar"
                    onClick={onClose}
                    className="
                        fixed inset-0 z-40
                        bg-foreground/30
                        backdrop-blur-sm
                        lg:hidden
                    "
                />
            )}

            {/* =========================
                Sidebar
            ========================== */}
            <aside
                className={cn(
                    "fixed inset-y-0 left-0 z-50 w-64",
                    "flex flex-col",
                    "bg-primary",
                    "border-r border-primary-hover/40",
                    "shadow-xl",
                    "transition-transform duration-300",
                    "lg:translate-x-0",
                    open
                        ? "translate-x-0"
                        : "-translate-x-full",
                )}
            >
                {/* =========================
                    Brand
                ========================== */}
                <div
                    className="
                        flex h-20 shrink-0
                        items-center
                        border-b border-primary-hover/40
                        px-5
                    "
                >
                    <Link
                        href="/"
                        onClick={onClose}
                        className="
                            flex min-w-0
                            items-center gap-3
                        "
                    >
                        <div
                            className="
                                flex size-10 shrink-0
                                items-center justify-center
                                rounded-xl
                                bg-primary-foreground/10
                                text-primary-foreground
                                ring-1
                                ring-primary-foreground/10
                            "
                        >
                            <GraduationCap className="size-5" />
                        </div>

                        <div className="min-w-0">
                            <h1
                                className="
                                    truncate
                                    text-sm
                                    font-bold
                                    tracking-tight
                                    text-primary-foreground
                                "
                            >
                                School ERP
                            </h1>

                            <p
                                className="
                                    truncate
                                    text-[11px]
                                    text-primary-foreground
                                "
                            >
                                Management System
                            </p>
                        </div>
                    </Link>

                    {/* Mobile Close */}
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close sidebar"
                        className="
                            ml-auto
                            rounded-lg
                            p-2
                            text-primary-foreground
                            transition-colors
                            hover:bg-primary-hover
                            lg:hidden
                        "
                    >
                        <X className="size-5" />
                    </button>
                </div>

                {/* =========================
                    Navigation
                ========================== */}
                <div
                    className="
                        flex-1
                        overflow-y-auto
                        px-3
                        py-5
                    "
                >
                    {/* Overview */}
                    <p
                        className="
                            mb-3
                            px-3
                            text-[10px]
                            font-semibold
                            uppercase
                            tracking-[0.14em]
                            text-primary-foreground
                        "
                    >
                        Overview
                    </p>

                    <nav className="space-y-1">
                        {mainMenuItems.map((item) => {
                            const Icon = item.icon;

                            const active = isActive(
                                item.href,
                            );

                            const childActive =
                                hasActiveChild(
                                    item.children,
                                );

                            const hasChildren =
                                Boolean(
                                    item.children?.length,
                                );

                            /*
                             * =========================
                             * Dropdown Menu
                             * =========================
                             */
                            if (hasChildren) {
                                return (
                                    <SidebarDropdown
                                        key={item.title}
                                        item={item}
                                        childActive={
                                            childActive
                                        }
                                        isActive={isActive}
                                        onClose={onClose}
                                        open={
                                            openDropdown ===
                                            item.title
                                        }
                                        onToggle={() =>
                                            handleDropdownToggle(
                                                item.title,
                                            )
                                        }
                                    />
                                );
                            }

                            /*
                             * =========================
                             * Normal Menu
                             * =========================
                             */
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href!}
                                    onClick={() => {
                                        /*
                                         * Clicking a normal
                                         * menu closes any
                                         * opened dropdown.
                                         */
                                        setOpenDropdown(null);
                                        onClose();
                                    }}
                                    className={cn(
                                        "group relative",
                                        "flex items-center gap-3",
                                        "rounded-xl px-3 py-2.5",
                                        "text-sm font-medium",
                                        "transition-all duration-200",

                                        active
                                            ? [
                                                "bg-primary-foreground",
                                                "text-primary",
                                                "shadow-sm",
                                            ]
                                            : [
                                                "text-primary-foreground",
                                                "hover:bg-primary-hover",
                                            ],
                                    )}
                                >
                                    {/* Active Indicator */}
                                    {active && (
                                        <span
                                            className="
                                                absolute
                                                left-0
                                                top-1/2
                                                h-6
                                                w-1
                                                -translate-y-1/2
                                                rounded-r-full
                                                bg-primary
                                            "
                                        />
                                    )}

                                    <Icon
                                        className={cn(
                                            "size-4.5 shrink-0",
                                            active
                                                ? "text-primary"
                                                : "text-primary-foreground",
                                        )}
                                    />

                                    <span className="truncate">
                                        {item.title}
                                    </span>
                                </Link>
                            );
                        })}
                    </nav>

                    {/* =========================
                        System
                    ========================== */}
                    <p
                        className="
                            mb-3
                            mt-8
                            px-3
                            text-[10px]
                            font-semibold
                            uppercase
                            tracking-[0.14em]
                            text-primary-foreground
                        "
                    >
                        System
                    </p>

                    <nav className="space-y-1">
                        {systemMenuItems.map((item) => {
                            const Icon = item.icon;

                            const active = isActive(
                                item.href,
                            );

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href!}
                                    onClick={() => {
                                        setOpenDropdown(null);
                                        onClose();
                                    }}
                                    className={cn(
                                        "group relative",
                                        "flex items-center gap-3",
                                        "rounded-xl px-3 py-2.5",
                                        "text-sm font-medium",
                                        "transition-all duration-200",

                                        active
                                            ? [
                                                "bg-primary-foreground",
                                                "text-primary",
                                                "shadow-sm",
                                            ]
                                            : [
                                                "text-primary-foreground",
                                                "hover:bg-primary-hover",
                                            ],
                                    )}
                                >
                                    {active && (
                                        <span
                                            className="
                                                absolute
                                                left-0
                                                top-1/2
                                                h-6
                                                w-1
                                                -translate-y-1/2
                                                rounded-r-full
                                                bg-primary
                                            "
                                        />
                                    )}

                                    <Icon
                                        className={cn(
                                            "size-4.5 shrink-0",
                                            active
                                                ? "text-primary"
                                                : "text-primary-foreground",
                                        )}
                                    />

                                    <span className="truncate">
                                        {item.title}
                                    </span>
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                {/* =========================
                    User Profile
                ========================== */}
                <div
                    className="
                        shrink-0
                        border-t
                        border-primary-hover/40
                        p-3
                    "
                >
                    <div
                        className="
                            flex items-center gap-3
                            rounded-xl
                            bg-primary-hover
                            p-3
                            ring-1
                            ring-primary-foreground/5
                        "
                    >
                        <div
                            className="
                                flex size-9 shrink-0
                                items-center justify-center
                                rounded-full
                                bg-primary-foreground/10
                                text-xs
                                font-bold
                                text-primary-foreground
                                ring-1
                                ring-primary-foreground/10
                            "
                        >
                            AI
                        </div>

                        <div className="min-w-0">
                            <p
                                className="
                                    truncate
                                    text-sm
                                    font-semibold
                                    text-primary-foreground
                                "
                            >
                                Admin
                            </p>

                            <p
                                className="
                                    truncate
                                    text-xs
                                    text-primary-foreground
                                "
                            >
                                Administrator
                            </p>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
}

/* =====================================================
   Sidebar Dropdown
===================================================== */

interface SidebarDropdownProps {
    item: {
        title: string;
        icon: React.ComponentType<{
            className?: string;
        }>;
        children?: {
            title: string;
            href?: string;
            icon: React.ComponentType<{
                className?: string;
            }>;
        }[];
    };

    childActive: boolean;

    isActive: (
        href?: string,
        exact?: boolean,
    ) => boolean;

    onClose: () => void;

    open: boolean;

    onToggle: () => void;
}

function SidebarDropdown({
    item,
    childActive,
    isActive,
    onClose,
    open,
    onToggle,
}: SidebarDropdownProps) {
    const Icon = item.icon;

    return (
        <div>
            {/* =========================
                Parent
            ========================== */}
            <button
                type="button"
                onClick={onToggle}
                className={cn(
                    "group relative w-full",
                    "flex items-center gap-3",
                    "rounded-xl px-3 py-2.5",
                    "text-sm font-medium",
                    "transition-all duration-200", "cursor-pointer",

                    childActive
                        ? [
                            "bg-primary-foreground",
                            "text-primary",
                            "shadow-sm",
                        ]
                        : [
                            "text-primary-foreground",
                            "hover:bg-primary-hover",
                        ],
                )}
            >
                {childActive && (
                    <span
                        className="
                            absolute
                            left-0
                            top-1/2
                            h-6
                            w-1
                            -translate-y-1/2
                            rounded-r-full
                            bg-primary
                        "
                    />
                )}

                <Icon
                    className={cn(
                        "size-4.5 shrink-0",
                        childActive
                            ? "text-primary"
                            : "text-primary-foreground",
                    )}
                />

                <span className="flex-1 truncate text-left">
                    {item.title}
                </span>

                <ChevronDown
                    className={cn(
                        "size-4 shrink-0",
                        "transition-transform duration-200",
                        open && "rotate-180",
                    )}
                />
            </button>

            {/* =========================
                Children
            ========================== */}
            <div
                className={cn(
                    "grid transition-all duration-200",
                    open
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0",
                )}
            >
                <div className="overflow-hidden">
                    <div
                        className="
                            ml-5
                            mt-1
                            space-y-1
                            border-l
                            border-primary-foreground/20
                            pl-3
                        "
                    >
                        {item.children?.map((child) => {
                            const ChildIcon =
                                child.icon;

                            const active = isActive(
                                child.href,
                                true,
                            );

                            return (
                                <Link
                                    key={child.href}
                                    href={child.href!}
                                    onClick={onClose}
                                    className={cn(
                                        "flex items-center gap-2.5",
                                        "rounded-lg px-3 py-2",
                                        "text-xs font-medium",
                                        "transition-colors",

                                        active
                                            ? [
                                                "bg-primary-foreground/15",
                                                "text-primary-foreground",
                                            ]
                                            : [
                                                "text-primary-foreground",
                                                "hover:bg-primary-hover",
                                                "hover:text-primary-foreground",
                                            ],
                                    )}
                                >
                                    <ChildIcon className="size-3.5 shrink-0" />

                                    <span className="truncate">
                                        {child.title}
                                    </span>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}