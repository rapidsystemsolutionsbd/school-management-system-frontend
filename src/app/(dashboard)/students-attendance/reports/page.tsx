"use client";

import { Suspense } from "react";

import { ReusableTabs, type TabItem, } from "@/components/common/tabs/ReusableTabs";
import BlankSheet from "./BlankSheet";
import MonthlyReports from "./MonthlyReports";




type ReportTab = "blank-sheet" | "monthly-report";

const updateTabs: TabItem<ReportTab>[] = [
    {
        value: "blank-sheet",
        label: "Blank Sheet",
        content: <BlankSheet />,
    },
    {
        value: "monthly-report",
        label: "Monthly Report",
        content: <MonthlyReports />,
    },

];

export default function ReportPage() {
    return (
        <div className="min-h-screen space-y-5 bg-background p-4">
            <div className="border-b border-primary pb-2 text-center">
                <h1 className="text-xl font-bold text-foreground">
                    Attendance Report
                </h1>
            </div>

            <Suspense
                fallback={
                    <div className="py-8 text-center text-muted">
                        Loading student information...
                    </div>
                }
            >
                <ReusableTabs tabs={updateTabs} />
            </Suspense>
        </div>
    );
}