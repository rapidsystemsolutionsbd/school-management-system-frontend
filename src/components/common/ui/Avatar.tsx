export function Avatar({ name }: { name: string }) {
    const initials =
        name
            .split(" ")
            .filter(Boolean)
            .slice(0, 2)
            .map((part) => part[0])
            .join("")
            .toUpperCase() || "?";

    return (
        <span aria-hidden="true" className="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-full text-xs font-bold">
            {initials}
        </span>
    );
}
