import type { ReactNode } from "react";
import { AlertTriangle, Inbox, Lock, type LucideIcon } from "lucide-react";

import { Button } from "@/components/common/buttons";
import { getApiErrorStatus, getApiErrorText } from "@/lib/ApiErrorHandle";

export function EmptyState({ title, description, icon: Icon = Inbox, action }: { title: string; description?: string; icon?: LucideIcon; action?: ReactNode }) {
    return (
        <div className="border-border bg-card flex flex-col items-center rounded-xl border p-8 text-center">
            <div className="bg-primary/10 text-primary mb-3 flex size-12 items-center justify-center rounded-xl">
                <Icon aria-hidden="true" className="size-6" />
            </div>
            <p className="text-foreground font-semibold">{title}</p>
            {description && <p className="text-muted mt-1 max-w-md text-sm">{description}</p>}
            {action && <div className="mt-4">{action}</div>}
        </div>
    );
}

export function NoAccess() {
    return <EmptyState icon={Lock} title="You don't have access" description="Ask your school admin if you need this." />;
}

export function ErrorState({ error, onRetry }: { error: unknown; onRetry?: () => void }) {
    const status = getApiErrorStatus(error);

    if (status === 403) return <NoAccess />;
    if (status === 404) return <EmptyState title="Not found" description="It may have been deleted." />;

    return (
        <div role="alert">
            <EmptyState
                icon={AlertTriangle}
                title="Couldn't load this"
                description={getApiErrorText(error)}
                action={
                    onRetry && (
                        <Button type="search" size="sm" onClick={onRetry}>
                            Try again
                        </Button>
                    )
                }
            />
        </div>
    );
}
