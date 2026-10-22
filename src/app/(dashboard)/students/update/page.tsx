
"use client";

import { ReusableTabs, type TabItem } from "@/components/common/tabs/ReusableTabs";
import StudentUpdateForm from "./StudentUpdateForm";

type RegistrationTab = "basic" | "photo" | "details" | "class" | "status";

const updateTabs: TabItem<RegistrationTab>[] = [
    {
        value: "basic",
        label: "Basic Information",
        content: <StudentUpdateForm />,
    },
    {
        value: "photo",
        label: "Photo",
        content: <div>Student Photo Form</div>,
    },
    {
        value: "details",
        label: "Details",
        content: <div>Student Details Form</div>,
    },
    {
        value: "class",
        label: "Class",
        content: <div>Class Information Form</div>,
    },
    {
        value: "status",
        label: "Status",
        content: <div>Student Status Form</div>,
    },
];

export default function UpdatePage() {
    return (
        <div className="min-h-screen space-y-5 bg-background p-4">
            {/* Title */}
            <div className="border-b border-primary pb-2 text-center">
                <h1 className="text-xl font-bold text-foreground">
                    Update Student
                </h1>
            </div>

            {/* Tabs */}
            <ReusableTabs
                tabs={updateTabs}
                defaultValue="basic"
            />
        </div>
    );
}
