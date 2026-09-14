"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export type ButtonType =
    | "submit"
    | "cancel"
    | "reset"
    | "search";

export type ButtonSize =
    | "sm"
    | "md"
    | "lg";

export interface ButtonProps
    extends Omit<
        React.ButtonHTMLAttributes<HTMLButtonElement>,
        "type"
    > {
    type?: ButtonType;
    size?: ButtonSize;
    loading?: boolean;
    loadingText?: string;
}

const typeStyles: Record<ButtonType, string> = {
    submit:
        "bg-primary text-primary-foreground hover:bg-primary-hover",

    cancel:
        "bg-danger text-white hover:bg-red-700",

    reset:
        "bg-secondary text-secondary-foreground hover:bg-secondary-hover",

    search:
        "bg-info text-white hover:bg-sky-700",
};

const buttonText: Record<ButtonType, string> = {
    submit: "Save",
    cancel: "Cancel",
    reset: "Reset",
    search: "Search",
};

const sizeStyles: Record<ButtonSize, string> = {
    sm: "h-9 px-3 text-sm",
    md: "h-10 px-4 text-sm",
    lg: "h-11 px-6 text-base",
};

export function Button({
    type = "submit",
    size = "md",
    loading = false,
    loadingText,
    disabled,
    children,
    className,
    ...props
}: ButtonProps) {
    const htmlType =
        type === "cancel" || type === "search"
            ? "button"
            : type;

    return (
        <button
            {...props}
            type={htmlType}
            disabled={disabled || loading}
            className={cn(
                "inline-flex items-center justify-center gap-2",
                "rounded-md font-medium",
                "cursor-pointer",
                "transition-all duration-200 ease-in-out",
                "hover:-translate-y-0.5 hover:shadow-md",
                "active:translate-y-0 active:scale-[0.98]",
                "focus:outline-none focus:ring-2 focus:ring-ring/50",
                "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
                typeStyles[type],
                sizeStyles[size],
                className
            )}
        >
            {loading && (
                <span
                    className="
                        size-4
                        animate-spin
                        rounded-full
                        border-2
                        border-current
                        border-t-transparent
                    "
                />
            )}

            {loading
                ? loadingText ?? "Processing..."
                : children ?? buttonText[type]}
        </button>
    );
}