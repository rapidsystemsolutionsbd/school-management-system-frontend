
"use client";

import * as React from "react";
import {
    useFormContext,
    type FieldValues,
    type Path,
} from "react-hook-form";

import { cn } from "@/lib/utils";

export interface FormCheckboxProps<T extends FieldValues>
    extends Omit<
        React.InputHTMLAttributes<HTMLInputElement>,
        "name" | "type"
    > {
    name: Path<T>;
    label: string;
    required?: boolean;
    helperText?: string;
}

export function FormCheckbox<T extends FieldValues>({
    name,
    label,
    required = false,
    helperText,
    className,
    ...props
}: FormCheckboxProps<T>) {
    const {
        register,
        formState: { errors },
    } = useFormContext<T>();

    const error = errors[name];

    const errorMessage =
        error?.message?.toString();

    return (
        <div className="w-full">
            <label
                htmlFor={name}
                className={cn(
                    "inline-flex items-center gap-2",
                    "cursor-pointer select-none",
                    "text-sm text-foreground",
                    "disabled:cursor-not-allowed"
                )}
            >
                <input
                    id={name}
                    type="checkbox"
                    {...register(name)}
                    {...props}
                    className={cn(
                        "size-4 shrink-0",
                        "cursor-pointer",
                        "rounded border",
                        "border-input",
                        "accent-primary",
                        "focus:outline-none",
                        "disabled:cursor-not-allowed",
                        "disabled:opacity-50",
                        className
                    )}
                />

                <span>
                    {label}

                    {required && (
                        <span className="ml-1 text-danger">
                            *
                        </span>
                    )}
                </span>
            </label>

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
