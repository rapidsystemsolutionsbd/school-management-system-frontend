export function Skeleton({ rows = 3 }: { rows?: number }) {
    return (
        <div role="status" aria-label="Loading" className="space-y-3">
            {Array.from({ length: rows }, (_, index) => (
                <div key={index} className="bg-muted-background border-border h-14 animate-pulse rounded-lg border" />
            ))}
        </div>
    );
}
