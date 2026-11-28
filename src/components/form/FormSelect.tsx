"use client";

import * as React from "react";
import { useFormContext, type FieldValues, type Path } from "react-hook-form";

import { cn } from "@/lib/utils";
import { ISetupOption } from "@/app/(dashboard)/configuration/class-config/class-configuration.types";

export interface ISelectOption {
    label: string;
    value: string;
}

export interface FormSelectProps<T extends FieldValues> extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "name"> {
    name: Path<T>;
    label?: string;
    options: ISetupOption[];
    required?: boolean;
    helperText?: string;
    placeholder?: string;
}

export function FormSelect<T extends FieldValues>({ name, label, options, required = false, helperText, placeholder = "Select an option", className, ...props }: FormSelectProps<T>) {
    const {
        register,
        setValue,
        watch,
        formState: { errors },
    } = useFormContext<T>();

    const currentValue = watch(name);

    // React.useEffect(() => {
    //     if (options.length === 1 && !currentValue) {
    //         setValue(name, options[0].name as never, {
    //             shouldValidate: true,
    //             shouldDirty: false,
    //         });
    //     }
    // }, [options, name, currentValue, setValue]);

    React.useEffect(() => {
        if (options.length === 1 && !currentValue) {
            setValue(name, options[0].id as never, {
                shouldValidate: true,
                shouldDirty: false,
            });
        }
    }, [options, name, currentValue, setValue]);

    const error = errors[name];
    const errorMessage = error?.message?.toString();

    return (
        <div className="w-full">
            <div className="relative">
                <select
                    id={name}
                    {...register(name)}
                    {...props}
                    className={cn(
                        "peer w-full h-11 appearance-none rounded-md border",
                        "border-input bg-background",
                        "px-3 pt-3 pr-10 pb-2",
                        "text-foreground text-sm",
                        "outline-none",
                        "transition-all duration-200",
                        "focus:border-primary",
                        errorMessage && "border-danger",
                        "disabled:cursor-not-allowed",
                        "disabled:opacity-50",

                        className,
                    )}
                >
                    <option value="">{placeholder}</option>

                    {options.map((option) => (
                        <option key={option.id} value={option.id}>
                            {option.name}
                        </option>
                    ))}
                </select>

                <label
                    htmlFor={name}
                    className={cn(
                        "pointer-events-none absolute",
                        "top-0 left-3",
                        "-translate-y-1/2",
                        "bg-background px-1",
                        "text-muted text-xs",
                        "transition-all duration-200",

                        "peer-focus:text-primary",

                        errorMessage && "text-danger",
                    )}
                >
                    {label}

                    {required && <span className="text-danger ml-1">*</span>}
                </label>

                {/* Dropdown Arrow */}
                <span className="text-muted pointer-events-none absolute top-1/2 right-3 -translate-y-1/2">▾</span>
            </div>

            {errorMessage ? <p className="text-danger mt-1 text-sm">{errorMessage}</p> : helperText ? <p className="text-muted mt-1 text-sm">{helperText}</p> : null}
        </div>
    );
}
