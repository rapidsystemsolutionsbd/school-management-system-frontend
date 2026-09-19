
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

/* --------------------------------
 * Common Button Styles
 * -------------------------------- */

const baseStyles = `
    inline-flex
    items-center
    justify-center
    gap-2
    font-medium
    text-center
    leading-5
    rounded-md
    cursor-pointer
    select-none

    transition-all
    duration-200
    ease-out

    text-white
    bg-gradient-to-r
    hover:bg-gradient-to-br

    border
    border-white/20

    shadow-[0_4px_0_0_rgb(0_0_0/0.20),0_6px_12px_rgb(0_0_0/0.15)]

    hover:-translate-y-[1px]
    hover:shadow-[0_5px_0_0_rgb(0_0_0/0.20),0_8px_16px_rgb(0_0_0/0.18)]

    active:translate-y-[3px]
    active:scale-[0.98]
    active:shadow-[0_1px_0_0_rgb(0_0_0/0.20),0_2px_4px_rgb(0_0_0/0.15)]

    focus:outline-none
    focus-visible:ring-2
    focus-visible:ring-primary-400
    focus-visible:ring-offset-2

    disabled:pointer-events-none
    disabled:cursor-not-allowed
    disabled:opacity-50
`;

// const baseStyles = `
//     inline-flex
//     items-center
//     justify-center
//     gap-2
//     font-medium
//     text-center
//     leading-5
//     rounded-md
//     cursor-pointer
//     transition-all
//     duration-200
//     ease-in-out
//     active:translate-y-0
//     active:scale-[0.95]
//     focus:outline-none
//     disabled:pointer-events-none
//     disabled:cursor-not-allowed
//     disabled:opacity-50
//     text-white
//     bg-gradient-to-r
//     hover:bg-gradient-to-br
//     shadow
// `;

/* --------------------------------
 * Button Type Styles
 * -------------------------------- */

const typeStyles: Record<ButtonType, string> = {
    submit: `
        from-primary-500
        via-primary-600
        to-primary-700
        shadow-primary-500/50
        dark:shadow-primary-800/80
    `,

    cancel: `
        from-danger-400
        via-danger-500
        to-danger-600
        shadow-danger-500/50
        dark:shadow-danger-800/80
    `,

    reset: `
        from-secondary-500
        via-secondary-600
        to-secondary-700
        shadow-secondary-500/50
        dark:shadow-secondary-800/80
    `,

    search: `
        from-info-400
        via-info-500
        to-info-600
        shadow-info-500/50
        dark:shadow-info-800/80
    `,
};
/* --------------------------------
 * Button Size Styles
 * -------------------------------- */

const sizeStyles: Record<ButtonSize, string> = {
    sm: "h-9 px-3 text-xs",
    md: "h-10 px-4 text-sm",
    lg: "h-11 px-6 text-base",
};

/* --------------------------------
 * Default Button Text
 * -------------------------------- */

const buttonText: Record<ButtonType, string> = {
    submit: "Save",
    cancel: "Cancel",
    reset: "Reset",
    search: "Search",
};

/* --------------------------------
 * Button Component
 * -------------------------------- */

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
                // Common
                baseStyles,

                // Type
                typeStyles[type],

                // Size
                sizeStyles[size],

                // Custom
                className
            )}
        >
            {loading && (
                <span
                    aria-hidden="true"
                    className="
                        size-4
                        shrink-0
                        animate-spin
                        rounded-full
                        border-2
                        border-current
                        border-t-transparent
                    "
                />
            )}

            <span>
                {loading
                    ? loadingText ?? "Processing..."
                    : children ?? buttonText[type]}
            </span>
        </button>
    );
}