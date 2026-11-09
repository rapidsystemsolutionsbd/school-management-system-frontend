"use client";

import { Suspense } from "react";
import { ReusableTabs, type TabItem, } from "@/components/common/tabs/ReusableTabs";
import SectionWiseFeeCollection from "./SectionWiseFeeCollection";
import { StudentWIseFeeCollection } from "./StudentWIseFeeCollection";


type ReportTab = "studentWise" | "sectionWise";

const updateTabs: TabItem<ReportTab>[] = [
    {
        value: "studentWise",
        label: "Student Wise",
        // content: <>Fee Head</>,
        content: <StudentWIseFeeCollection />,
    },
    {
        value: "sectionWise",
        label: "Section Wise",
        // content: <>Fee Head</>,
        content: <SectionWiseFeeCollection />,
    },


];

export default function setup() {
    return (
        <div className="min-h-screen space-y-5 bg-background p-4">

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