"use client";

import { useState } from "react";
import { Search } from "lucide-react";

import { Badge } from "@/components/common/ui/Badge";
import { Skeleton } from "@/components/common/ui/Skeleton";
import { EmptyState, ErrorState } from "@/components/common/ui/States";
import { useGetApiEndpointsQuery } from "@/lib/api/accessApi";
import type { IApiEndpoint } from "../../access.types";

const flags = (endpoint: IApiEndpoint) => (
    <div className="flex flex-wrap gap-1">
        {endpoint.isPublic && <Badge tone="warning">Public</Badge>}
        {endpoint.isDefault && <Badge tone="info">Always included</Badge>}
        {!endpoint.canBeGranted && <Badge>Cannot be given</Badge>}
    </div>
);

/** Every API of the system with the permission it needs. Read only. */
export function ApiList({ tenantId }: { tenantId?: string }) {
    const { currentData: endpoints, error, refetch } = useGetApiEndpointsQuery({ tenantId });
    const [search, setSearch] = useState("");

    if (error) return <ErrorState error={error} onRetry={refetch} />;
    if (!endpoints) return <Skeleton rows={5} />;

    const text = search.trim().toLowerCase();
    const shown = endpoints.filter((item) => !text || [item.method, item.url, item.group, item.name, item.code].some((value) => value.toLowerCase().includes(text)));

    return (
        <div className="space-y-3">
            <label className="relative block">
                <span className="sr-only">Search APIs</span>
                <Search aria-hidden="true" className="text-muted absolute top-1/2 left-3 size-4 -translate-y-1/2" />
                <input
                    type="search"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search by address, name, group or code"
                    className="border-input bg-background text-foreground focus:border-primary h-11 w-full rounded-md border pr-3 pl-9 text-sm outline-none"
                />
            </label>
            <p role="status" className="text-muted text-xs">
                {shown.length} of {endpoints.length} APIs
            </p>

            {shown.length === 0 ? (
                <EmptyState title="Nothing to show" description="No API matches your search." />
            ) : (
                <ul className="border-border bg-card divide-border divide-y rounded-xl border">
                    {shown.map((item) => (
                        <li key={`${item.method} ${item.url}`} className="grid grid-cols-1 gap-2 p-3 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)_auto] md:items-center">
                            <div className="flex min-w-0 items-start gap-2">
                                <Badge tone={item.method === "DELETE" ? "danger" : item.method === "GET" ? "info" : "primary"}>{item.method}</Badge>
                                <code className="text-foreground min-w-0 text-xs break-all">{item.url}</code>
                            </div>
                            <div className="min-w-0">
                                <p className="text-foreground text-sm break-words">
                                    {item.name} <span className="text-muted text-xs">in {item.group}</span>
                                </p>
                                <p className="text-muted text-xs break-all">{item.code}</p>
                            </div>
                            {flags(item)}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
