"use client";

import { Suspense } from "react";
import { ReusableTabs, type TabItem, } from "@/components/common/tabs/ReusableTabs";
import FeeHeadSetup from "./fee-head-setup/FeeHeadSetup";
import FeeSubHeadSetup from "./fee-sub-head-setup/FeeSubHeadSetup";
import WaiverSetup from "./waiver/WaiverSetup";

type ReportTab = "feeHead" | "feeSubhead" | "waiver";

const updateTabs: TabItem<ReportTab>[] = [
    {
        value: "feeHead",
        label: "Fee Head",
        // content: <>Fee Head</>,
        content: <FeeHeadSetup />,
    },
    {
        value: "feeSubhead",
        label: "Fee Sub Head",
        // content: <> Fee Subhead</>,
        content: <FeeSubHeadSetup />,
    },
    {
        value: "waiver",
        label: "Waiver",
        // content: <> Fee Subhead</>,
        content: <WaiverSetup />,
    },

];

export default function setup() {
    return (
        <div className="min-h-screen space-y-5 bg-background p-4">
            <div className="border-b border-primary pb-2 text-center">
                <h1 className="text-xl font-bold text-foreground">
                    Accounts Setup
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