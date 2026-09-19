"use client";

import * as React from "react";
import {
    useFormContext,
    type FieldValues,
    type Path,
} from "react-hook-form";

import { cn } from "@/lib/utils";

export interface SelectOption {
    label: string;
    value: string;
}

export interface FormSelectProps<T extends FieldValues>
    extends Omit<
        React.SelectHTMLAttributes<HTMLSelectElement>,
        "name"
    > {
    name: Path<T>;
    label: string;
    options: SelectOption[];
    required?: boolean;
    helperText?: string;
    placeholder?: string;
}

export function FormSelect<T extends FieldValues>({
    name,
    label,
    options,
    required = false,
    helperText,
    placeholder = "Select an option",
    className,
    ...props
}: FormSelectProps<T>) {
    const {
        register,
        formState: { errors },
    } = useFormContext<T>();

    const error = errors[name];

    const errorMessage =
        error?.message?.toString();

    return (
        <div className="w-full">
            <div className="relative">
                <select
                    id={name}
                    {...register(name)}
                    {...props}
                    className={cn(
                        "peer w-full appearance-none rounded-md border",
                        "border-input bg-background",
                        "px-3 pt-3 pb-2 pr-10",
                        "text-sm text-foreground",
                        "outline-none",
                        "transition-all duration-200",

                        "focus:border-primary",

                        errorMessage && "border-danger",

                        "disabled:cursor-not-allowed",
                        "disabled:opacity-50",

                        className
                    )}
                >
                    <option value="">
                        {placeholder}
                    </option>

                    {options.map((option) => (
                        <option
                            key={option.value}
                            value={option.value}
                        >
                            {option.label}
                        </option>
                    ))}
                </select>

                <label
                    htmlFor={name}
                    className={cn(
                        "pointer-events-none absolute",
                        "left-3 top-0",
                        "-translate-y-1/2",
                        "bg-background px-1",
                        "text-xs text-muted",
                        "transition-all duration-200",

                        "peer-focus:text-primary",

                        errorMessage &&
                        "text-danger"
                    )}
                >
                    {label}

                    {required && (
                        <span className="ml-1 text-danger">
                            *
                        </span>
                    )}
                </label>

                {/* Dropdown Arrow */}
                <span
                    className="
                        pointer-events-none
                        absolute
                        right-3
                        top-1/2
                        -translate-y-1/2
                        text-muted
                    "
                >
                    ▾
                </span>
            </div>

            {errorMessage ? (
                <p className="mt-1 text-sm text-danger">
                    {errorMessage}
                </p>
            ) : helperText ? (
                <p className="mt-1 text-sm text-muted">
                    {helperText}
                </p>
            ) : null}
        </div>
    );
}