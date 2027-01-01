"use client";

import type { LucideIcon } from "lucide-react";
import { toast } from "react-toastify";

import { cn } from "@/lib/utils";
import { Tooltip } from "./Tooltip";

const tones = {
    primary: "text-primary hover:bg-primary/10",
    info: "text-info hover:bg-info/10",
    warning: "text-warning-700 hover:bg-warning/10",
    danger: "text-danger hover:bg-danger/10",
};

interface ActionButtonProps {
    label: string;
    icon: LucideIcon;
    onClick: () => void;
    tone?: keyof typeof tones;
    /** Why the action is not available. It stays focusable and explains itself. */
    disabledReason?: string;
}

export function ActionButton({ label, icon: Icon, onClick, tone = "primary", disabledReason }: ActionButtonProps) {
    return (
        <Tooltip content={disabledReason ?? label}>
            <button
                type="button"
                aria-label={disabledReason ? `${label}. ${disabledReason}` : label}
                aria-disabled={!!disabledReason}
                onClick={() => (disabledReason ? toast.info(disabledReason) : onClick())}
                className={cn(
                    "focus-visible:ring-ring inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md transition-colors focus-visible:ring-2 focus-visible:outline-none",
                    tones[tone],
                    disabledReason && "cursor-not-allowed opacity-40",
                )}
            >
                <Icon aria-hidden="true" className="size-4" />
            </button>
        </Tooltip>
    );
}
