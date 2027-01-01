"use client";

import type { ReactNode } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";

import { cn } from "@/lib/utils";

interface ModalProps {
    open: boolean;
    onClose: () => void;
    title: string;
    description?: ReactNode;
    /** "drawer" slides in from the right and takes the full height. */
    variant?: "modal" | "drawer";
    children: ReactNode;
}

/** Dialog with focus trap and Escape to close. Put a ModalBody and ModalFooter inside. */
export function Modal({ open, onClose, title, description, variant = "modal", children }: ModalProps) {
    const isDrawer = variant === "drawer";

    return (
        <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
            <Dialog.Portal>
                <Dialog.Backdrop className="bg-foreground/40 fixed inset-0 z-100 backdrop-blur-sm" />
                <Dialog.Popup
                    className={cn(
                        "border-border bg-card text-foreground fixed z-100 flex flex-col overflow-hidden shadow-2xl",
                        isDrawer ? "inset-y-0 right-0 w-full max-w-lg border-l" : "top-1/2 left-1/2 max-h-[92vh] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-2xl border",
                    )}
                >
                    <div className="border-border flex items-start justify-between gap-3 border-b px-5 py-4">
                        <div className="min-w-0">
                            <Dialog.Title className="text-foreground text-lg font-bold tracking-tight break-words">{title}</Dialog.Title>
                            {description && <Dialog.Description className="text-muted mt-0.5 text-sm">{description}</Dialog.Description>}
                        </div>
                        <Dialog.Close aria-label="Close" className="text-muted hover:bg-muted-background hover:text-foreground inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors">
                            <X className="size-5" />
                        </Dialog.Close>
                    </div>
                    {children}
                </Dialog.Popup>
            </Dialog.Portal>
        </Dialog.Root>
    );
}

export function ModalBody({ children }: { children: ReactNode }) {
    return <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-5">{children}</div>;
}

export function ModalFooter({ children }: { children: ReactNode }) {
    return <div className="border-border bg-muted-background/30 flex flex-col-reverse gap-3 border-t p-4 sm:flex-row sm:justify-end">{children}</div>;
}
