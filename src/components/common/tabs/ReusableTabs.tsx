
"use client";

import * as React from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export interface TabItem<T extends string = string> {
    value: T;
    label: string;
    disabled?: boolean;
    content: React.ReactNode;
}

interface ReusableTabsProps<T extends string> {
    tabs: readonly TabItem<T>[];
}

export function ReusableTabs<T extends string>({ tabs }: ReusableTabsProps<T>) {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const firstEnabledTab = tabs.find((tab) => !tab.disabled);

    const urlTab = searchParams.get("tab");

    const activeItem = tabs.find(
        (tab) => tab.value === urlTab && !tab.disabled,
    );

    const selectedItem = activeItem ?? firstEnabledTab;

    // Initialize the query parameter when missing or invalid.
    React.useEffect(() => {
        if (!selectedItem) return;

        if (urlTab !== selectedItem.value) {
            const params = new URLSearchParams(searchParams.toString());

            params.set("tab", selectedItem.value);

            router.replace(`${pathname}?${params.toString()}`, {
                scroll: false,
            });
        }
    }, [
        pathname,
        router,
        searchParams,
        selectedItem,
        urlTab,
    ]);

    const handleTabChange = (value: T) => {
        const tab = tabs.find(
            (item) => item.value === value && !item.disabled,
        );

        if (!tab) return;

        const params = new URLSearchParams(searchParams.toString());
        params.set("tab", value);

        router.replace(`${pathname}?${params.toString()}`, {
            scroll: false,
        });
    };

    return (
        <div className="w-full space-y-2 ">
            <div
                role="tablist"
                aria-label="Tabs"
                className="flex flex-wrap gap-1 border-b border-border "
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
                            onClick={() => handleTabChange(tab.value)}
                            className={[
                                "rounded-t-lg border border-b-0 px-2 py-1 text-sm font-medium transition-colors",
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
                >
                    {selectedItem.content}
                </div>
            )}
        </div>
    );
}
