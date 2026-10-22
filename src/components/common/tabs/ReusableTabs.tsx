
"use client";

import * as React from "react";

export interface TabItem<T extends string = string> {
    value: T;
    label: string;
    disabled?: boolean;
    content: React.ReactNode;
}

interface ReusableTabsProps<T extends string> {
    tabs: readonly TabItem<T>[];
    defaultValue?: T;
    className?: string;
    tabListClassName?: string;
    contentClassName?: string;
}

export function ReusableTabs<T extends string>({
    tabs,
    defaultValue,
    className = "",
    tabListClassName = "",
    contentClassName = "",
}: ReusableTabsProps<T>) {
    const firstEnabledTab = tabs.find((tab) => !tab.disabled);

    const initialTab =
        tabs.find(
            (tab) => tab.value === defaultValue && !tab.disabled
        )?.value ?? firstEnabledTab?.value;

    const [activeTab, setActiveTab] = React.useState<T | undefined>(
        initialTab
    );

    const activeItem = tabs.find(
        (tab) => tab.value === activeTab && !tab.disabled
    );

    // If the current tab disappears or becomes disabled,
    // display the first available tab without updating state in an effect.
    const selectedItem = activeItem ?? firstEnabledTab;

    return (
        <div className={`w-full space-y-4 ${className}`}>
            <div
                role="tablist"
                aria-label="Tabs"
                className={`flex flex-wrap gap-2 border-b border-border ${tabListClassName}`}
            >
                {tabs.map((tab) => {
                    const isActive = selectedItem?.value === tab.value;

                    return (
                        <button
                            key={tab.value}
                            id={`tab-${tab.value}`}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            aria-controls={`panel-${tab.value}`}
                            disabled={tab.disabled}
                            onClick={() => setActiveTab(tab.value)}
                            className={[
                                "rounded-t-md border px-4 py-2 text-sm font-medium transition-colors",
                                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                "disabled:cursor-not-allowed disabled:opacity-50",
                                isActive
                                    ? "border-primary bg-primary text-primary-foreground"
                                    : "border-border bg-card text-foreground hover:bg-muted cursor-pointer",
                            ].join(" ")}
                        >
                            {tab.label}
                        </button>
                    );
                })}
            </div>

            {selectedItem && (
                <div
                    id={`panel-${selectedItem.value}`}
                    role="tabpanel"
                    aria-labelledby={`tab-${selectedItem.value}`}
                    className={contentClassName}
                >
                    {selectedItem.content}
                </div>
            )}
        </div>
    );
}
