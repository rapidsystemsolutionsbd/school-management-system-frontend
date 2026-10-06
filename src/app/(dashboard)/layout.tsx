"use client";

import * as React from "react";

import { Sidebar } from "@/components/dashboard/Sidebar";
import { Header } from "@/components/dashboard/Header";

interface DashboardLayoutProps {
    children: React.ReactNode;
}

export default function DashboardLayout({
    children,
}: DashboardLayoutProps) {
    const [sidebarOpen, setSidebarOpen] = React.useState(false);

    return (
        <div className="min-h-screen bg-background">
            <Sidebar
                open={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            <div className="lg:pl-64">
                <Header
                    onMenuClick={() =>
                        setSidebarOpen(true)
                    }
                />

                <main className="min-h-[calc(100vh-4rem)] p-4 sm:p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}