import type { ReactNode } from "react";

export function PageHeader({ title, description, action }: { title: ReactNode; description: string; action?: ReactNode }) {
    return (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
                <h1 className="text-foreground text-2xl font-bold tracking-tight break-words">{title}</h1>
                <p className="text-muted mt-1 text-sm">{description}</p>
            </div>
            {action}
        </div>
    );
}
