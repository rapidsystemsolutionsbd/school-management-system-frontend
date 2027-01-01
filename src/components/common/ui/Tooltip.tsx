"use client";

import type { ReactElement, ReactNode } from "react";
import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";

export function Tooltip({ content, children }: { content: ReactNode; children: ReactElement<Record<string, unknown>> }) {
    return (
        <BaseTooltip.Root>
            <BaseTooltip.Trigger render={children} delay={200} />
            <BaseTooltip.Portal>
                <BaseTooltip.Positioner sideOffset={6} className="z-110">
                    <BaseTooltip.Popup className="bg-foreground text-background max-w-xs rounded-md px-2.5 py-1.5 text-xs break-words shadow-lg">{content}</BaseTooltip.Popup>
                </BaseTooltip.Positioner>
            </BaseTooltip.Portal>
        </BaseTooltip.Root>
    );
}
