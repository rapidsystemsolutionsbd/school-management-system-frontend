"use client";

import { Suspense } from "react";
import {
    ReusableTabs,
    type TabItem,
} from "@/components/common/tabs/ReusableTabs";

import StudentSelectionForm from "./StudentSelectionForm";
import type { StudentIdMode } from "./student.types";

const registrationTabs: TabItem<StudentIdMode>[] = [
    {
        value: "auto",
        label: "Auto ID",
        content: <StudentSelectionForm mode="auto" />,
    },
    {
        value: "custom",
        label: "Custom ID",
        content: <StudentSelectionForm mode="custom" />,
    },
];

export default function RegistrationPage() {
    return (
        <div className="min-h-screen space-y-5 bg-background p-4">
            <div className="border-b border-primary pb-2 text-center">
                <h1 className="text-xl font-bold text-foreground">
                    Student Registration by Excel
                </h1>
            </div>

            <Suspense
                fallback={
                    <div className="py-8 text-center text-muted">
                        Loading registration form...
                    </div>
                }
            >
                <ReusableTabs tabs={registrationTabs} />
            </Suspense>
        </div>
    );
}