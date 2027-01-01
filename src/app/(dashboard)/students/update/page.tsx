"use client";

import { Suspense } from "react";

import {
    ReusableTabs,
    type TabItem,
} from "@/components/common/tabs/ReusableTabs";

// import StudentUpdateForm from "./StudentUpdateForm";
import PhotoUpdateForm from "./PhotoUpdateForm";
import StudentDetailsUpdate from "./StudentDetailsUpdate";
import StudentUpdateStatus from "./StudentUpdateStatus";
import StudentUpdateClass from "./StudentUpdateClass";
// import StudentUpdateForm from "./StudentUpdateForm";

type RegistrationTab = "basic" | "photo" | "details" | "class" | "status";

const updateTabs: TabItem<RegistrationTab>[] = [
    // {
    //     value: "basic",
    //     label: "Basic Information",
    //     content: <StudentUpdateForm />,
    // },
    {
        value: "photo",
        label: "Photo",
        content: <PhotoUpdateForm />,
    },
    {
        value: "details",
        label: "Details",
        content: <StudentDetailsUpdate />,
    },
    {
        value: "class",
        label: "Class",
        content: <StudentUpdateClass />,
    },
    {
        value: "status",
        label: "Status",
        content: <StudentUpdateStatus />,
    },
];

export default function UpdatePage() {
    return (
        <div className="min-h-screen space-y-5 bg-background p-4">
            <div className="border-b border-primary pb-2 text-center">
                <h1 className="text-xl font-bold text-foreground">
                    Update Student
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