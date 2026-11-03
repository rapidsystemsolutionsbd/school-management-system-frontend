"use client";

import { Suspense } from "react";

import {
    ReusableTabs,
    type TabItem,
} from "@/components/common/tabs/ReusableTabs";
import ClassWiseStudent from "./ClassWiseStudent";
import SectionWiseStudent from "./SectionWiseStudent";
import StudentSummaryReport from "./StudentSummaryReport";



type ReportTab = "class" | "section" | "group" | "summary";

const updateTabs: TabItem<ReportTab>[] = [
    {
        value: "class",
        label: "CLass Wise Sudent",
        content: <ClassWiseStudent />,
    },
    {
        value: "section",
        label: "Section Wise Sudent",
        content: <SectionWiseStudent />,
    },
    {
        value: "summary",
        label: " Sudent Summary",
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