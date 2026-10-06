"use client";

import * as React from "react";
import {
    useFormContext,
    useWatch,
    type FieldValues,
    type Path,
} from "react-hook-form";

import { cn } from "@/lib/utils";

export interface FormFieldProps<T extends FieldValues>
    extends Omit<
        React.InputHTMLAttributes<HTMLInputElement>,
        "name"
    > {
    name: Path<T>;
    label: string;
    required?: boolean;
    helperText?: string;
    placeholder?: string
}

export function FormField<T extends FieldValues>({
    name,
    label,
    required = false,
    helperText,
    className,
    placeholder,
    ...props
}: FormFieldProps<T>) {
    const {
        register,
        formState: { errors },
    } = useFormContext<T>();

    const value = useWatch({
        name,
    });

    const error = errors[name];

    const errorMessage = error?.message?.toString();

    const isFilled =
        value !== undefined &&
        value !== null &&
        String(value).trim() !== "";

    return (
        <div className="w-full">
            <div className="relative">
                <input
                    id={name}
                    {...register(name)}
                    {...props}
                    className={cn(
                        "peer w-full rounded-md border",
                        "border-input bg-background",
                        "px-3 pt-3 pb-2",
                        "text-sm text-foreground",
                        "outline-none",
                        "transition-all duration-200",
                        "focus:border-primary",
                        errorMessage &&
                        "border-danger focus:border-danger",
                        "disabled:cursor-not-allowed",
                        "disabled:opacity-50",
                        className,
                    )}
                />

                <label
                    htmlFor={name}
                    className={cn(
                        "pointer-events-none absolute",
                        "left-3 top-1/2",
                        "-translate-y-1/2",
                        "bg-background px-1",
                        "text-sm text-muted",
                        "transition-all duration-200",

                        // Focus
                        "peer-focus:top-0",
                        "peer-focus:-translate-y-1/2",
                        "peer-focus:text-xs",
                        "peer-focus:text-primary",

                        // Existing value / Edit mode
                        isFilled && [
                            "top-0",
                            "-translate-y-1/2",
                            "text-xs",
                        ],

                        // Error
                        errorMessage &&
                        "peer-focus:text-danger",

                        errorMessage &&
                        isFilled &&
                        "text-danger",
                    )}
                >
                    {label}

                    {required && (
                        <span className="ml-1 text-danger">
                            *
                        </span>
                    )}
                </label>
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