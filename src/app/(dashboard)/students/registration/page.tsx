"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import StudentSelectionForm from "./StudentSelectionForm";
// import { StudentSelectionForm } from "../components/StudentSelectionForm";

type RegistrationTab = "auto" | "custom";

export default function RegistrationPage() {
    const [activeTab, setActiveTab] =
        useState<RegistrationTab>("auto");

    return (
        <div className="min-h-screen space-y-5 bg-background p-4">
            {/* Title */}
            <div className="border-b border-primary-600 pb-1 text-center">
                <h1 className="text-xl font-bold text-foreground">
                    Student Registration With{" "}
                    {activeTab === "auto" ? "Auto" : "Custom"} ID
                </h1>
            </div>

            {/* Tabs */}
            <div className="border-border flex gap-2 border-b">
                <button
                    type="button"
                    onClick={() => setActiveTab("auto")}
                    className={cn(
                        "min-w-40 rounded-t-md border px-6 py-3",
                        "text-sm font-semibold transition-colors",
                        activeTab === "auto"
                            ? "border-primary bg-primary text-primary-foreground"
                            : "cursor-pointer border-border bg-white text-foreground hover:bg-muted"
                    )}
                >
                    Auto ID
                </button>

                <button
                    type="button"
                    onClick={() => setActiveTab("custom")}
                    className={cn(
                        "min-w-40 rounded-t-md border px-6 py-3",
                        "text-sm font-semibold transition-colors",
                        activeTab === "custom"
                            ? "border-primary bg-primary text-primary-foreground"
                            : "cursor-pointer border-border bg-white text-foreground hover:bg-muted"
                    )}
                >
                    Custom ID
                </button>
            </div>

            {/* Form */}
            <div>
                <StudentSelectionForm
                    mode={activeTab}
                />
            </div>
        </div>
    );
}