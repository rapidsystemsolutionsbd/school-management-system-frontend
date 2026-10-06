"use client";

import * as React from "react";
import {
    Bell,
    Menu,
    ChevronDown,
} from "lucide-react";

interface HeaderProps {
    onMenuClick: () => void;
}

export function Header({
    onMenuClick,
}: HeaderProps) {
    return (
        <header
            className="
                sticky top-0 z-30
                h-20
                border-b border-border
                bg-card
                shadow-sm
            "
        >
            <div
                className="
                    flex h-full items-center
                    justify-between
                    px-4
                    sm:px-6
                    lg:px-8
                "
            >
                {/* Left */}
                <div className="flex items-center gap-3">
                    {/* Mobile Menu */}
                    <button
                        type="button"
                        onClick={onMenuClick}
                        aria-label="Open sidebar"
                        className="
                            rounded-xl
                            p-2.5
                            text-muted
                            transition-colors
                            hover:bg-muted-background
                            hover:text-foreground
                            lg:hidden
                        "
                    >
                        <Menu className="size-5" />
                    </button>

                    {/* Page Title */}
                    <div className="hidden sm:block">
                        <p className="text-xs font-medium text-muted">
                            School Management System
                        </p>

                        <h1 className="text-lg font-bold text-foreground">
                            Dashboard
                        </h1>
                    </div>
                </div>

                {/* Right */}
                <div className="flex items-center gap-2">

                    {/* Notification */}
                    <button
                        type="button"
                        aria-label="Notifications"
                        className="
                            relative
                            rounded-xl
                            p-2.5
                            text-muted
                            transition-colors
                            hover:bg-muted-background
                            hover:text-primary
                        "
                    >
                        <Bell className="size-5" />

                        {/* Notification Dot */}
                        <span
                            className="
                                absolute
                                right-2
                                top-2
                                size-2
                                rounded-full
                                bg-danger
                                ring-2
                                ring-card
                            "
                        />
                    </button>

                    {/* Divider */}
                    <div
                        className="
                            mx-1
                            hidden
                            h-8
                            w-px
                            bg-border
                            sm:block
                        "
                    />

                    {/* Profile */}
                    <button
                        type="button"
                        className="
                            flex
                            items-center
                            gap-2
                            rounded-xl
                            p-1.5
                            transition-colors
                            hover:bg-muted-background
                            sm:gap-3
                        "
                    >
                        {/* Avatar */}
                        <div
                            className="
                                flex
                                size-10
                                items-center
                                justify-center
                                rounded-full
                                bg-primary
                                text-xs
                                font-bold
                                text-primary-foreground
                                shadow-sm
                            "
                        >
                            AI
                        </div>

                        {/* User Info */}
                        <div className="hidden text-left lg:block">
                            <p
                                className="
                                    text-sm
                                    font-semibold
                                    text-foreground
                                "
                            >
                                Admin
                            </p>

                            <p
                                className="
                                    text-[11px]
                                    text-muted
                                "
                            >
                                Administrator
                            </p>
                        </div>

                        {/* Dropdown */}
                        <ChevronDown
                            className="
                                hidden
                                size-4
                                text-muted
                                lg:block
                            "
                        />
                    </button>
                </div>
            </div>
        </header>
    );
}