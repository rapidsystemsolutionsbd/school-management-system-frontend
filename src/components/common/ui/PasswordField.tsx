"use client";

import { useState } from "react";
import { useWatch, type FieldValues, type Path } from "react-hook-form";
import { Eye, EyeOff } from "lucide-react";

import { FormField } from "@/components/form";
import { cn } from "@/lib/utils";

const LEVELS = ["Too short", "Weak", "Fair", "Good", "Strong"];
const COLORS = ["bg-danger", "bg-danger", "bg-warning", "bg-info", "bg-success"];

function strength(password: string) {
    if (password.length < 8) return 0;

    const kinds = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((pattern) => pattern.test(password)).length;

    return Math.min(4, Math.max(1, kinds - 1 + (password.length >= 12 ? 1 : 0)));
}

export function PasswordField<T extends FieldValues>({ name, label, showStrength = false, autoComplete = "new-password" }: { name: Path<T>; label: string; showStrength?: boolean; autoComplete?: string }) {
    const [visible, setVisible] = useState(false);
    const value = String(useWatch({ name }) ?? "");
    const score = strength(value);

    return (
        <div>
            <div className="relative">
                <FormField<T> name={name} label={label} required type={visible ? "text" : "password"} autoComplete={autoComplete} className="pr-11" />
                <button
                    type="button"
                    onClick={() => setVisible((previous) => !previous)}
                    aria-label={visible ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
                    className="text-muted hover:text-foreground focus-visible:ring-ring absolute top-2 right-2 inline-flex size-7 cursor-pointer items-center justify-center rounded-md focus-visible:ring-2 focus-visible:outline-none"
                >
                    {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
            </div>

            {showStrength && value && (
                <div className="mt-2 flex items-center gap-3">
                    <div aria-hidden="true" className="flex flex-1 gap-1">
                        {[1, 2, 3, 4].map((step) => (
                            <span key={step} className={cn("h-1.5 flex-1 rounded-full", step <= score ? COLORS[score] : "bg-muted-background")} />
                        ))}
                    </div>
                    <span aria-live="polite" className="text-muted text-xs">
                        Strength: {LEVELS[score]}
                    </span>
                </div>
            )}
        </div>
    );
}
