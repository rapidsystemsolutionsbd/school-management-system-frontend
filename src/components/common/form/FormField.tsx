"use client";

import * as React from "react";
import {
    useFormContext,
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
}

export function FormField<T extends FieldValues>({
    name,
    label,
    required = false,
    helperText,
    className,
    ...props
}: FormFieldProps<T>) {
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
                <input
                    id={name}
                    placeholder=" "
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
                        // "focus:ring-2 focus:ring-ring/20",

                        errorMessage &&
                        "border-danger focus:border-danger",

                        "disabled:cursor-not-allowed",
                        "disabled:opacity-50",

                        className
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

                        // Focus হলে উপরে যাবে
                        "peer-focus:top-0",
                        "peer-focus:-translate-y-1/2",
                        "peer-focus:text-xs",
                        "peer-focus:text-primary",

                        // Value থাকলেও উপরে থাকবে
                        "peer-[:not(:placeholder-shown)]:top-0",
                        "peer-[:not(:placeholder-shown)]:-translate-y-1/2",
                        "peer-[:not(:placeholder-shown)]:text-xs",

                        errorMessage &&
                        "peer-focus:text-danger"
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