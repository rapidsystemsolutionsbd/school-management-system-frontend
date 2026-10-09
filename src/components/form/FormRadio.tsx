"use client";

import * as React from "react";
import { useFormContext, type FieldValues, type Path } from "react-hook-form";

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

export function FormRadio<T extends FieldValues>({ name, label, options, required = false, helperText, disabled = false, className }: FormRadioProps<T>) {
    const {
        register,
        formState: { errors },
    } = useFormContext<T>();

    const error = errors[name];

    const errorMessage = error?.message?.toString();

    return (
        <div className={cn("w-full", className)}>
            <div className="text-foreground mb-2 text-sm font-medium">
                {label}

                {required && <span className="text-danger ml-1">*</span>}
            </div>

            <div className="flex flex-wrap gap-5">
                {options.map((option) => (
                    <label key={option.value} className={cn("flex items-center gap-2", "text-foreground text-sm", disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer")}>
                        <input type="radio" value={option.value} disabled={disabled} {...register(name)} className="accent-primary h-4 w-4" />

                        {option.label}
                    </label>
                ))}
            </div>

            {errorMessage ? <p className="text-danger mt-1 text-sm">{errorMessage}</p> : helperText ? <p className="text-muted mt-1 text-sm">{helperText}</p> : null}
        </div>
    );
}
