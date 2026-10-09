"use client";

import * as React from "react";
import { Bell, Menu, ChevronDown } from "lucide-react";

interface HeaderProps {
    onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
    return (
        <header className="border-border bg-card sticky top-0 z-30 h-20 border-b shadow-sm">
            <div className="flex h-full items-center justify-between px-4 sm:px-6 lg:px-8">
                {/* Left */}
                <div className="flex items-center gap-3">
                    {/* Mobile Menu */}
                    <button
                        type="button"
                        onClick={onMenuClick}
                        aria-label="Open sidebar"
                        className="text-muted hover:bg-muted-background hover:text-foreground rounded-xl p-2.5 transition-colors lg:hidden"
                    >
                        <Menu className="size-5" />
                    </button>

                    {/* Page Title */}
                    <div className="hidden sm:block">
                        <p className="text-muted text-xs font-medium">School Management System</p>

                        <h1 className="text-foreground text-lg font-bold">Dashboard</h1>
                    </div>
                </div>

                {/* Right */}
                <div className="flex items-center gap-2">
                    {/* Notification */}
                    <button type="button" aria-label="Notifications" className="text-muted hover:bg-muted-background hover:text-primary relative rounded-xl p-2.5 transition-colors">
                        <Bell className="size-5" />

                        {/* Notification Dot */}
                        <span className="bg-danger ring-card absolute top-2 right-2 size-2 rounded-full ring-2" />
                    </button>

                    {/* Divider */}
                    <div className="bg-border mx-1 hidden h-8 w-px sm:block" />

                    {/* Profile */}
                    <button type="button" className="hover:bg-muted-background flex items-center gap-2 rounded-xl p-1.5 transition-colors sm:gap-3">
                        {/* Avatar */}
                        <div className="bg-primary text-primary-foreground flex size-10 items-center justify-center rounded-full text-xs font-bold shadow-sm">AI</div>

                        {/* User Info */}
                        <div className="hidden text-left lg:block">
                            <p className="text-foreground text-sm font-semibold">Admin</p>

                            <p className="text-muted text-[11px]">Administrator</p>
                        </div>

                        {/* Dropdown */}
                        <ChevronDown className="text-muted hidden size-4 lg:block" />
                    </button>
                </div>
            </div>
        </header>
    );
}
