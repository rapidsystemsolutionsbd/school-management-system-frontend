"use client";

import { Suspense } from "react";
import { ReusableTabs, type TabItem, } from "@/components/common/tabs/ReusableTabs";
import FeeHeadSetup from "./fee-head-setup/FeeHeadSetup";
import FeeSubHeadSetup from "./fee-sub-head-setup/FeeSubHeadSetup";
import WaiverSetup from "./waiver/WaiverSetup";
import LedgerSetup from "./ledger/LedgerSetup";

type ReportTab = "feeHead" | "feeSubhead" | "waiver" | "ledger";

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
        content: <WaiverSetup />,
    },
    {
        value: "ledger",
        label: "Ledger",
        content: <LedgerSetup />,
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