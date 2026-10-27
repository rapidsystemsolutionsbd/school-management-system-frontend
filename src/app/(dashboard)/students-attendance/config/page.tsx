"use client";

import { Suspense } from "react";

import {
    ReusableTabs,
    type TabItem,
} from "@/components/common/tabs/ReusableTabs";
import PeriodConfiguration from "./period/PeriodConfiguration";
import SmsTemplatePage from "./SMS/SmsTemplatePage";




type ReportTab = "period" | "sms" | "device";

const updateTabs: TabItem<ReportTab>[] = [
    {
        value: "period",
        label: "Period Configuration",
        content: <PeriodConfiguration />,
    },
    {
        value: "sms",
        label: "SMS Configuration",
        content: <SmsTemplatePage />,
    },
    {
        value: "device",
        label: "Device Configuration",
        content: <>device</>,
    },

];

export default function AttendanceConfig() {
    return (
        <div className="min-h-screen space-y-5 bg-background p-4">
            <div className="border-b border-primary pb-2 text-center">
                <h1 className="text-xl font-bold text-foreground">
                    Student Attendance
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