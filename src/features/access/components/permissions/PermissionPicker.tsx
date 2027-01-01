"use client";

import { useState } from "react";
import { ChevronDown, Info, Search } from "lucide-react";

import { Badge, type BadgeTone } from "@/components/common/ui/Badge";
import { EmptyState } from "@/components/common/ui/States";
import { Tooltip } from "@/components/common/ui/Tooltip";
import { cn } from "@/lib/utils";
import type { IPermissionGroup, IPermissionItem, PermissionType } from "../../access.types";
import { useAccess } from "../../useAccess";

export const TYPE_TONES: Record<PermissionType, BadgeTone> = {
    View: "info",
    Create: "success",
    Edit: "primary",
    Delete: "danger",
    Screen: "neutral",
};

// The API lists these only for a super admin on "Platform".
const PLATFORM_GROUPS = ["debug", "endpointpermissions", "permissions", "tenants"];
const isPlatformGroup = (name: string) => PLATFORM_GROUPS.includes(name.replace(/\s+/g, "").toLowerCase());

interface PermissionPickerProps {
    groups: IPermissionGroup[];
    /** Chosen codes. The "always included" ones are shown as chosen whether listed or not. */
    value: string[];
    onChange: (codes: string[]) => void;
    /** Why nothing can be changed. */
    readOnlyReason?: string;
}

const quickButton = "border-border text-foreground hover:bg-muted-background focus-visible:ring-ring cursor-pointer rounded-md border px-2.5 py-1 text-xs font-medium focus-visible:ring-2 focus-visible:outline-none";

export function PermissionPicker({ groups, value, onChange, readOnlyReason }: PermissionPickerProps) {
    const { can, hasFullAccess, isSuperAdmin } = useAccess();
    const [search, setSearch] = useState("");
    const [selectedOnly, setSelectedOnly] = useState(false);
    const [open, setOpen] = useState<string[]>([]);

    const selected = new Set(value);
    // Rows that share a code are one permission: they are ticked, locked and counted together.
    const defaults = new Set(groups.flatMap((group) => group.permissions.filter((item) => item.isDefault).map((item) => item.code)));
    const isChecked = (item: IPermissionItem) => defaults.has(item.code) || selected.has(item.code);
    // Users who aren't admins can only give or take away what they hold.
    const isLocked = (item: IPermissionItem) => !!readOnlyReason || defaults.has(item.code) || !can(item.code);

    const change = (items: IPermissionItem[], wanted: (item: IPermissionItem) => boolean) => {
        const next = new Set(value);

        for (const item of items) {
            if (isLocked(item)) continue;
            if (wanted(item)) next.add(item.code);
            else next.delete(item.code);
        }

        onChange([...next]);
    };

    const text = search.trim().toLowerCase();
    const visible = groups
        .map((group) => ({
            ...group,
            shown: group.permissions.filter(
                (item) => (!selectedOnly || isChecked(item)) && (!text || group.group.toLowerCase().includes(text) || item.name.toLowerCase().includes(text) || item.code.toLowerCase().includes(text)),
            ),
        }))
        .filter((group) => group.shown.length > 0);

    return (
        <div className="space-y-3">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <label className="relative flex-1">
                    <span className="sr-only">Search permissions</span>
                    <Search aria-hidden="true" className="text-muted absolute top-1/2 left-3 size-4 -translate-y-1/2" />
                    <input
                        type="search"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search permissions"
                        className="border-input bg-background text-foreground focus:border-primary h-11 w-full rounded-md border pr-3 pl-9 text-sm outline-none"
                    />
                </label>
                <label className="text-foreground inline-flex cursor-pointer items-center gap-2 text-sm">
                    <input type="checkbox" checked={selectedOnly} onChange={(event) => setSelectedOnly(event.target.checked)} className="accent-primary size-4" />
                    Show selected only
                </label>
            </div>

            {readOnlyReason ? (
                <p className="bg-warning/10 text-foreground rounded-md p-3 text-sm">{readOnlyReason}</p>
            ) : (
                !hasFullAccess && <p className="bg-warning/10 text-foreground rounded-md p-3 text-sm">Greyed-out permissions can&apos;t be changed: you can only give or take away permissions you have yourself.</p>
            )}

            {visible.length === 0 && <EmptyState title="Nothing to show" description={selectedOnly ? "Nothing is selected yet, or the search matches none of it." : "No permission matches your search."} />}

            {visible.map((group, index) => {
                const count = new Set(group.permissions.filter(isChecked).map((item) => item.code)).size;
                const total = new Set(group.permissions.map((item) => item.code)).size;
                const all = count === total;
                // Searching opens the matches.
                const expanded = !!text || selectedOnly || open.includes(group.group);
                const editable = group.permissions.some((item) => !isLocked(item));

                return (
                    <section key={group.group} className="border-border bg-card overflow-hidden rounded-lg border">
                        <div className="flex flex-wrap items-center gap-3 p-3">
                            <input
                                type="checkbox"
                                aria-label={`Select all in ${group.group}`}
                                checked={all}
                                ref={(node) => {
                                    if (node) node.indeterminate = !all && count > 0;
                                }}
                                disabled={!editable}
                                onChange={() => change(group.permissions, () => group.permissions.some((item) => !isLocked(item) && !isChecked(item)))}
                                className="accent-primary size-4 shrink-0 cursor-pointer disabled:cursor-not-allowed"
                            />
                            <h3 className="min-w-48 flex-1">
                                <button
                                    type="button"
                                    aria-expanded={expanded}
                                    aria-controls={`permission-group-${index}`}
                                    onClick={() => setOpen((current) => (current.includes(group.group) ? current.filter((name) => name !== group.group) : [...current, group.group]))}
                                    className="focus-visible:ring-ring flex w-full cursor-pointer flex-wrap items-center gap-x-2 rounded-sm text-left focus-visible:ring-2 focus-visible:outline-none"
                                >
                                    <ChevronDown aria-hidden="true" className={cn("text-muted size-4 shrink-0 transition-transform", !expanded && "-rotate-90")} />
                                    <span className="text-foreground text-sm font-semibold break-words">{group.group}</span>
                                    <span className="text-muted text-xs">
                                        {count} of {total} selected
                                    </span>
                                </button>
                            </h3>
                            {editable && (
                                <div className="flex gap-2">
                                    <button type="button" className={quickButton} onClick={() => change(group.permissions, (item) => item.type === "View")} aria-label={`View only for ${group.group}`}>
                                        View only
                                    </button>
                                    <button type="button" className={quickButton} onClick={() => change(group.permissions, () => true)} aria-label={`Full access for ${group.group}`}>
                                        Full access
                                    </button>
                                </div>
                            )}
                        </div>

                        {isSuperAdmin && isPlatformGroup(group.group) && <p className="bg-warning/10 text-foreground border-border border-t px-3 py-2 text-sm">These give control over all schools.</p>}

                        {expanded && (
                            <ul id={`permission-group-${index}`} className="border-border divide-border divide-y border-t">
                                {group.shown.map((item) => {
                                    const locked = isLocked(item);

                                    return (
                                        <li key={`${item.code}-${item.name}`} className="flex items-center gap-2 px-3 py-2.5">
                                            <label className={cn("flex min-w-0 flex-1 items-center gap-3", locked ? "cursor-not-allowed" : "cursor-pointer")}>
                                                <input
                                                    type="checkbox"
                                                    checked={isChecked(item)}
                                                    disabled={locked}
                                                    onChange={(event) => change([item], () => event.target.checked)}
                                                    className="accent-primary size-4 shrink-0 disabled:opacity-50"
                                                />
                                                <span className="min-w-0">
                                                    <span className="text-foreground block text-sm break-words">{item.name}</span>
                                                    {defaults.has(item.code) ? (
                                                        <span className="text-muted block text-xs">Always included</span>
                                                    ) : (
                                                        !readOnlyReason && !can(item.code) && <span className="text-muted block text-xs">You don&apos;t have this yourself</span>
                                                    )}
                                                </span>
                                            </label>
                                            <Badge tone={TYPE_TONES[item.type]}>{item.type}</Badge>
                                            <Tooltip content={item.code}>
                                                <button type="button" aria-label={`Code: ${item.code}`} className="text-muted focus-visible:ring-ring rounded-sm p-1 focus-visible:ring-2 focus-visible:outline-none">
                                                    <Info aria-hidden="true" className="size-4" />
                                                </button>
                                            </Tooltip>
                                        </li>
                                    );
                                })}
                            </ul>
                        )}
                    </section>
                );
            })}
        </div>
    );
}
