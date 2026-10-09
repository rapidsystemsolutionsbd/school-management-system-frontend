"use client";

import * as React from "react";

import { Header } from "./Header";
import { Sidebar } from "./Sidebar";

interface DashboardLayoutProps {
    children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
    const [sidebarOpen, setSidebarOpen] = React.useState(false);

    return (
        <div className="bg-background text-foreground min-h-screen">
            <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <div className="lg:pl-64">
                <Header onMenuClick={() => setSidebarOpen(true)} />

                <main className="min-h-[calc(100vh-4rem)] p-4 sm:p-6 lg:p-8">
                    <div className="mx-auto max-w-[1600px]">{children}</div>
                </main>
            </div>
        </div>
    );
}
