"use client";

import { Suspense } from "react";
import { ReusableTabs, type TabItem, } from "@/components/common/tabs/ReusableTabs";
import FeeSubHeadConfig from "./fee-sub-head/FeeSubHeadConfig";
import FeeAmountConfig from "./fee-amount/FeeAmountConfig";
import FeeSubHeadRemoveConfig from "./fee-Sub-head-remove/FeeSubHeadRemove";
import FeeSubHeadRemoveList from "./fee-Sub-head-remove-list/FeeSubHeadRemoveList";
import WaiverConfig from "./waiver/WaiverConfig";
import WaiverList from "./waiver-list/WaiverList";
import FixedFee from "./fixed-fee/FixedFee";

type ReportTab = "feeSubhead" | "feeAmount" | "waiver" | "feeSubheadRemove" | "feeSubheadRemoveList" | "waiverList" | "fixedFee";

const updateTabs: TabItem<ReportTab>[] = [

    {
        value: "feeSubhead",
        label: "Sub Head",
        // content: <> Fee Subhead</>,
        content: <FeeSubHeadConfig />,
    },

    {
        value: "feeAmount",
        label: "Fee Amount",
        content: <FeeAmountConfig />,
    },

    {
        value: "feeSubheadRemove",
        label: "Fee Sub Head Remove",
        content: <FeeSubHeadRemoveConfig />,
    },
    {
        value: "feeSubheadRemoveList",
        label: "Fee Sub Head Remove List",
        content: <FeeSubHeadRemoveList />,
    },
    {
        value: "waiver",
        label: "Waiver Config",
        content: <WaiverConfig />,
    },
    {
        value: "waiverList",
        label: "Waiver List",
        content: <WaiverList />,
    },
    {
        value: "fixedFee",
        label: "Fixed Fee Assign ",
        content: <FixedFee />,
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