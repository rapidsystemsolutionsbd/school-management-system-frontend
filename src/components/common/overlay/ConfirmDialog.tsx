"use client";

import type { ReactNode } from "react";

import { Button } from "@/components/common/buttons";
import { Modal, ModalFooter } from "./Modal";

interface ConfirmDialogProps {
    open: boolean;
    title: string;
    message: ReactNode;
    confirmLabel: string;
    loading?: boolean;
    danger?: boolean;
    onConfirm: () => void;
    onClose: () => void;
}

export function ConfirmDialog({ open, title, message, confirmLabel, loading, danger = true, onConfirm, onClose }: ConfirmDialogProps) {
    return (
        <Modal open={open} onClose={onClose} title={title}>
            <div className="text-foreground p-5 text-sm break-words">{message}</div>
            <ModalFooter>
                <Button type="reset" onClick={onClose}>
                    Keep as is
                </Button>
                <Button type={danger ? "cancel" : "submit"} loading={loading} onClick={onConfirm}>
                    {confirmLabel}
                </Button>
            </ModalFooter>
        </Modal>
    );
}
