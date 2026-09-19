"use client";

import * as React from "react";
import {
    useFormContext,
    type FieldValues,
    type Path,
} from "react-hook-form";

import { cn } from "@/lib/utils";

export interface FormTextareaProps<T extends FieldValues>
    extends Omit<
        React.TextareaHTMLAttributes<HTMLTextAreaElement>,
        "name"
    > {
    name: Path<T>;
    label: string;
    required?: boolean;
    helperText?: string;
}

export function FormTextarea<T extends FieldValues>({
    name,
    label,
    required = false,
    helperText,
    className,
    ...props
}: FormTextareaProps<T>) {
    const {
        register,
        formState: { errors },
    } = useFormContext<T>();

    const error = errors[name];

    const errorMessage = error?.message?.toString();

    return (
        <div className="w-full">
            <div className="relative">
                <textarea
                    id={name}
                    placeholder=" "
                    {...register(name)}
                    {...props}
                    className={cn(
                        "peer w-full min-h-25 rounded-md border",
                        "border-input bg-background",
                        "px-3 pt-4 pb-2",
                        "text-sm text-foreground",
                        "outline-none",
                        "resize-y",
                        "transition-all duration-200",
                        "focus:border-primary",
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
                        "left-3 top-4",
                        "bg-background px-1",
                        "text-sm text-muted",
                        "transition-all duration-200",

                        "peer-focus:top-0",
                        "peer-focus:text-xs",
                        "peer-focus:text-primary",

                        "peer-[:not(:placeholder-shown)]:top-0",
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