"use client";

import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { useFormContext, useWatch } from "react-hook-form";

import type {
    IGroupConfigurationForm,
    IGroupOption,
} from "./group-configuration.types";

interface GroupCheckboxDropdownProps {
    activeOptions: IGroupOption[];
}

export default function GroupCheckboxDropdown({
    activeOptions,
}: GroupCheckboxDropdownProps) {
    const [open, setOpen] = useState(false);

    const { control, setValue, getFieldState, formState } =
        useFormContext<IGroupConfigurationForm>();

    const selectedIds =
        useWatch({
            control,
            name: "groupIds",
        }) ?? [];

    const error = getFieldState(
        "groupIds",
        formState
    ).error;



    const toggleGroup = (id: string) => {
        const next = selectedIds.includes(id)
            ? selectedIds.filter((selectedId) => selectedId !== id)
            : [...selectedIds, id];

        setValue("groupIds", next, {
            shouldDirty: true,
            shouldValidate: true,
        });
    };

    const selectedNames = activeOptions
        .filter((item) => selectedIds.includes(item.id))
        .map((item) => item.name);

    return (
        <div className="space-y-1.5">
            <label className="text-foreground text-sm font-medium">
                Group Name <span className="text-danger">*</span>
            </label>

            <div className="relative">
                <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpen((previous) => !previous)}
                    className="border-input bg-background text-foreground flex min-h-11 w-full items-center justify-between gap-3 rounded-lg border px-3 py-2 text-left text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
                >
                    <span
                        className={
                            selectedNames.length
                                ? "truncate"
                                : "text-muted"
                        }
                    >
                        {selectedNames.length
                            ? selectedNames.join(", ")
                            : "Select groups"}
                    </span>

                    <ChevronDown className="size-4 shrink-0" />
                </button>

                {open && (
                    <div className="border-border bg-card absolute top-full z-20 mt-1 w-full rounded-lg border p-1 shadow-lg">
                        {activeOptions.length === 0 ? (
                            <p className="text-muted p-3 text-sm">
                                No groups available.
                            </p>
                        ) : (
                            activeOptions.map((item) => {
                                const checked = selectedIds.includes(
                                    item.id
                                );

                                return (
                                    <button
                                        key={item.id}
                                        type="button"
                                        onClick={() =>
                                            toggleGroup(item.id)
                                        }
                                        className="hover:bg-muted-background flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm"
                                    >
                                        <span
                                            className={`flex size-4 shrink-0 items-center justify-center rounded border ${checked
                                                ? "border-primary bg-primary text-primary-foreground"
                                                : "border-input"
                                                }`}
                                        >
                                            {checked && (
                                                <Check className="size-3" />
                                            )}
                                        </span>

                                        <span className="text-foreground">
                                            {item.name}
                                        </span>
                                    </button>
                                );
                            })
                        )}
                    </div>
                )}
            </div>

            {error?.message && (
                <p className="text-danger text-xs">
                    {error.message}
                </p>
            )}
        </div>
    );
}