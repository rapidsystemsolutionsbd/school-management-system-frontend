"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
    status: boolean;

    onToggle: (
        status: boolean
    ) => void | Promise<void>;

    loading?: boolean;
}

export function StatusBadge({
    status,
    onToggle,
    loading = false,
}: StatusBadgeProps) {
    const handleToggle = async () => {
        await onToggle(!status);
    };

    return (
        <button
            type="button"
            onClick={handleToggle}
            disabled={loading}
            className={cn(
                "inline-flex items-center gap-2",
                "rounded-full px-3 py-1",
                "text-xs font-medium",
                "transition-colors",
                "cursor-pointer",
                "disabled:pointer-events-none",
                "disabled:opacity-50",

                status
                    ? "bg-success/10 text-success hover:bg-success/20"
                    : "bg-danger/10 text-danger hover:bg-danger/20"
            )}
        >
            {loading && (
                <span
                    className="
                        size-3
                        animate-spin
                        rounded-full
                        border-2
                        border-current
                        border-t-transparent
                    "
                />
            )}

            {status
                ? "Active"
                : "Inactive"}
        </button>
    );
}