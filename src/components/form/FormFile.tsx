"use client";

import * as React from "react";
import {
    useFormContext,
    type FieldValues,
    type Path,
} from "react-hook-form";

import { cn } from "@/lib/utils";

export interface FormFileProps<T extends FieldValues>
    extends Omit<
        React.InputHTMLAttributes<HTMLInputElement>,
        "name" | "type"
    > {
    name: Path<T>;
    label: string;
    required?: boolean;
    helperText?: string;
}

export function FormFile<T extends FieldValues>({
    name,
    label,
    required = false,
    helperText,
    className,
    ...props
}: FormFileProps<T>) {
    const {
        register,
        formState: { errors },
    } = useFormContext<T>();

    const error = errors[name];

    const errorMessage = error?.message?.toString();

    return (
        <div className="w-full">
            <label
                htmlFor={name}
                className="mb-2 block text-sm font-medium text-foreground"
            >
                {label}

                {required && (
                    <span className="ml-1 text-danger">
                        *
                    </span>
                )}
            </label>

            <input
                id={name}
                type="file"
                {...register(name)}
                {...props}
                className={cn(
                    "block w-full rounded-md border",
                    "border-input bg-background",
                    "px-3 py-2",
                    "text-sm text-foreground",
                    "file:mr-4 file:rounded-md file:border-0",
                    "file:bg-secondary file:px-4 file:py-2",
                    "file:text-sm file:font-medium",
                    "file:text-foreground",
                    "focus:border-primary focus:outline-none",
                    errorMessage &&
                    "border-danger",
                    "disabled:cursor-not-allowed",
                    "disabled:opacity-50",
                    className
                )}
            />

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