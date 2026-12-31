"use client";

import { Suspense } from "react";

import {
    ReusableTabs,
    type TabItem,
} from "@/components/common/tabs/ReusableTabs";
import StudentSummaryReport from "./StudentSummaryReport";
import StudentReport from "./StudentReport";



type ReportTab = "all" | "summary";

const updateTabs: TabItem<ReportTab>[] = [
    {
        value: "all",
        label: "All Student",
        content: <StudentReport />,
    },
    {
        value: "summary",
        label: " Student Summary",
        content: <StudentSummaryReport />,
    },

];

export default function ReportPage() {
    return (
        <div className="min-h-screen space-y-5 bg-background p-4">
            <div className="border-b border-primary pb-2 text-center">
                <h1 className="text-xl font-bold text-foreground">
                    Students Reports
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