"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import {
    FieldValues,
    Path,
    useFormContext,
    useWatch,
} from "react-hook-form";

import { IGroupOption } from "@/app/(dashboard)/configuration/group-config/group-configuration.types";
import { cn } from "@/lib/utils";


interface GroupCheckboxDropdownProps<T extends FieldValues> {
    activeOptions: IGroupOption[];
    title: string;
    name: Path<T>;
    placeholder?: string;
    required?: boolean;
}

export default function GroupCheckboxDropdown<T extends FieldValues>({
    activeOptions,
    title,
    name,
    placeholder = "Select Options",
    required = false,
}: GroupCheckboxDropdownProps<T>) {
    const [open, setOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const {
        control,
        setValue,
        getFieldState,
        formState,
    } = useFormContext<T>();

    const watchedValue = useWatch({
        control,
        name,
    });



    const selectedIds: string[] = Array.isArray(watchedValue)
        ? watchedValue.filter(
            (value: unknown): value is string =>
                typeof value === "string"
        )
        : [];

    const availableSelectedIds = activeOptions
        .filter((item) => selectedIds.includes(item.id))
        .map((item) => item.id);

    const error = getFieldState(name, formState).error;
    const errorMessage = error?.message?.toString();

    const allSelected =
        activeOptions.length > 0 &&
        activeOptions.every((item) => selectedIds.includes(item.id));

    useEffect(() => {
        const handleOutsideClick = (event: MouseEvent) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setOpen(false);
            }
        };

        document.addEventListener("mousedown", handleOutsideClick);

        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
        };
    }, []);

    const updateSelectedIds = (ids: string[]) => {
        setValue(
            name,
            ids as import("react-hook-form").PathValue<T, Path<T>>,
            {
                shouldDirty: true,
                shouldValidate: true,
            }
        );
    };

    const toggleGroup = (id: string) => {
        const next = selectedIds.includes(id)
            ? selectedIds.filter((selectedId) => selectedId !== id)
            : [...selectedIds, id];

        updateSelectedIds(next);
    };

    const toggleAll = () => {
        if (allSelected) {
            // Remove all available options while preserving unrelated IDs.
            const availableIds = new Set(
                activeOptions.map((item) => item.id)
            );

            updateSelectedIds(
                selectedIds.filter((id) => !availableIds.has(id))
            );
        } else {
            // Select all available options without adding duplicates.
            updateSelectedIds([
                ...new Set([
                    ...selectedIds,
                    ...activeOptions.map((item) => item.id),
                ]),
            ]);
        }
    };



    return (
        <div className="w-full">
            <div ref={dropdownRef} className="relative">
                {/* Floating Label and Trigger */}
                <div
                    className={`relative h-11 rounded-md border bg-background px-3 transition-colors duration-200 ${errorMessage ? "border-danger" : "border-input"
                        }`}
                >
                    <label className="absolute -top-2 left-3 bg-background px-1 text-xs text-muted">
                        {title}
                        {required && <span className="ml-1 text-danger">*</span>}
                    </label>

                    <button
                        type="button"
                        aria-expanded={open}
                        aria-label={`${title}: ${availableSelectedIds.length} selected`}
                        onClick={() => setOpen((previous) => !previous)}
                        className="flex h-full w-full items-center justify-between gap-3 bg-transparent pt-1 text-left text-sm text-foreground outline-none"
                    >
                        <span
                            className={cn(
                                "min-w-0 flex-1 truncate",
                                selectedIds.length ? "text-foreground" : "text-muted"
                            )}
                        >
                            {availableSelectedIds.length > 0
                                ? `Selected (${availableSelectedIds.length})`
                                : placeholder}
                        </span>

                        <ChevronDown className="size-4 shrink-0 text-muted" />
                    </button>
                </div>

                {/* Options Dropdown */}
                {open && (
                    <div
                        className={cn(
                            "absolute left-0 top-full z-100 mt-1 w-full",
                            "max-h-56 overflow-y-auto overscroll-contain",
                            "rounded-md border border-border bg-background p-1 shadow-xl",
                            "isolate"
                        )}
                    >                        {/* Check All */}
                        <button
                            type="button"
                            onClick={toggleAll}
                            disabled={activeOptions.length === 0}
                            className="flex w-full cursor-pointer items-center gap-3 rounded-md border-b border-border px-3 py-2.5 text-left text-sm font-medium text-foreground transition-colors hover:bg-muted-background disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <span
                                className={cn(
                                    "flex size-4 shrink-0 items-center justify-center rounded border",
                                    allSelected
                                        ? "border-primary bg-primary text-primary-foreground"
                                        : "border-input bg-background"
                                )}
                            >
                                {allSelected && <Check className="size-3" />}
                            </span>

                            <span>
                                {allSelected ? "Uncheck All" : "Check All"}
                            </span>
                        </button>

                        {/* Individual Options */}
                        {activeOptions.length > 0 ? (
                            activeOptions.map((item) => {
                                const checked = selectedIds.includes(item.id);

                                return (
                                    <button
                                        key={item.id}
                                        type="button"
                                        onClick={() => toggleGroup(item.id)}
                                        aria-pressed={checked}
                                        className={cn(
                                            "flex w-full items-center gap-3 rounded-md px-3 py-2.5",
                                            "text-left text-sm text-foreground",
                                            "transition-colors hover:bg-muted-background"
                                        )}
                                    >
                                        <span
                                            className={cn(
                                                "flex size-4 shrink-0 items-center justify-center rounded border",
                                                checked
                                                    ? "border-primary bg-primary text-primary-foreground"
                                                    : "border-input bg-background"
                                            )}
                                        >
                                            {checked && (
                                                <Check className="size-3" />
                                            )}
                                        </span>

                                        <span className="min-w-0 flex-1 truncate">
                                            {item.name}
                                        </span>
                                    </button>
                                );
                            })
                        ) : (
                            <p className="px-3 py-2 text-sm text-muted">
                                No options available.
                            </p>
                        )}
                    </div>
                )}
            </div>

            {/* Validation */}
            {errorMessage && (
                <p className="mt-1 text-xs text-danger">
                    {errorMessage}
                </p>
            )}
        </div>
    );
}