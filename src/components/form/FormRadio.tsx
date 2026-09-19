"use client";

import * as React from "react";
import {
    useFormContext,
    type FieldValues,
    type Path,
} from "react-hook-form";

import { cn } from "@/lib/utils";

export interface FormRadioOption {
    label: string;
    value: string;
}

export interface FormRadioProps<T extends FieldValues> {
    name: Path<T>;
    label: string;
    options: FormRadioOption[];
    required?: boolean;
    helperText?: string;
    disabled?: boolean;
    className?: string;
}

export function FormRadio<T extends FieldValues>({
    name,
    label,
    options,
    required = false,
    helperText,
    disabled = false,
    className,
}: FormRadioProps<T>) {
    const {
        register,
        formState: { errors },
    } = useFormContext<T>();

    const error = errors[name];

    const errorMessage = error?.message?.toString();

    return (
        <div className={cn("w-full", className)}>
            <div className="mb-2 text-sm font-medium text-foreground">
                {label}

                {required && (
                    <span className="ml-1 text-danger">
                        *
                    </span>
                )}
            </div>

            <div className="flex flex-wrap gap-5">
                {options.map((option) => (
                    <label
                        key={option.value}
                        className={cn(
                            "flex items-center gap-2",
                            "text-sm text-foreground",
                            disabled
                                ? "cursor-not-allowed opacity-50"
                                : "cursor-pointer"
                        )}
                    >
                        <input
                            type="radio"
                            value={option.value}
                            disabled={disabled}
                            {...register(name)}
                            className="h-4 w-4 accent-primary"
                        />

                        {option.label}
                    </label>
                ))}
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