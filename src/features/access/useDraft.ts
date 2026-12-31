"use client";

import { useEffect, useState } from "react";

const sameSet = (a: string[], b: string[]) => a.length === b.length && a.every((item) => b.includes(item));

/** An editable copy of a saved list. It follows `saved` until the user changes something. */
export function useDraft(saved: string[]) {
    const [draft, setDraft] = useState<string[] | null>(null);

    return {
        value: draft ?? saved,
        set: setDraft,
        dirty: draft !== null && !sameSet(draft, saved),
        reset: () => setDraft(null),
    };
}

/** Asks before the tab is closed or reloaded with unsaved changes. */
export function useUnsavedWarning(dirty: boolean) {
    useEffect(() => {
        if (!dirty) return;

        const warn = (event: BeforeUnloadEvent) => event.preventDefault();

        window.addEventListener("beforeunload", warn);

        return () => window.removeEventListener("beforeunload", warn);
    }, [dirty]);
}
