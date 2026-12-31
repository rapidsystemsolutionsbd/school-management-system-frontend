import { Button } from "@/components/common/buttons";

interface SaveBarProps {
    summary: string;
    dirty: boolean;
    saving: boolean;
    saveLabel?: string;
    onSave: () => void;
    onCancel: () => void;
}

export function SaveBar({ summary, dirty, saving, saveLabel = "Save", onSave, onCancel }: SaveBarProps) {
    return (
        <div className="border-border bg-card sticky bottom-0 z-20 flex flex-col gap-3 rounded-xl border p-4 shadow-lg sm:flex-row sm:items-center sm:justify-between">
            <p role="status" className="text-foreground text-sm">
                <span className="font-semibold">{summary}</span>
                <span className="text-muted"> · {dirty ? "Unsaved changes" : "No unsaved changes"}</span>
            </p>
            <div className="flex gap-3">
                <Button type="cancel" onClick={onCancel} className="flex-1 sm:flex-none">
                    Cancel
                </Button>
                <Button loading={saving} disabled={!dirty} onClick={onSave} className="flex-1 sm:flex-none">
                    {saveLabel}
                </Button>
            </div>
        </div>
    );
}
