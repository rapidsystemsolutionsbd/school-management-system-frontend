
"use client";

import * as React from "react";
import Image from "next/image";
import { ImagePlus, Upload, X } from "lucide-react";

import { Button } from "@/components/common/buttons";

interface ImageUploadProps {
    label: string;
    description: string;
    preview: string | null;
    inputRef: React.RefObject<HTMLInputElement | null>;
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    /** Leave out when there is nothing that can be removed. */
    onRemove?: () => void;
    accept?: string;
    aspect?: "square" | "landscape";
}

export default function ImageUpload({
    label,
    description,
    preview,
    inputRef,
    onChange,
    onRemove,
    accept = "image/png,image/jpeg,image/webp",
    aspect = "square",
}: ImageUploadProps) {
    return (
        <div className="space-y-3">
            <div>
                <h3 className="text-foreground text-sm font-semibold">
                    {label}
                </h3>
                <p className="text-muted mt-1 text-xs">
                    {description}
                </p>
            </div>

            <div
                className={`border-border bg-muted-background/20 hover:border-primary/50 group relative flex min-h-36 flex-col items-center justify-center gap-3 rounded-xl border border-dashed p-4 text-center transition-colors ${preview ? "sm:flex-row sm:text-left" : ""
                    }`}
            >
                <div
                    className={`bg-card border-border relative flex shrink-0 items-center justify-center overflow-hidden rounded-xl border ${aspect === "square"
                        ? "size-28"
                        : "h-24 w-40"
                        }`}
                >
                    {preview ? (
                        <Image
                            src={preview}
                            alt={`${label} preview`}
                            fill
                            unoptimized
                            sizes="160px"
                            className="object-contain p-2"
                        />
                    ) : (
                        <div className="flex flex-col items-center gap-2">
                            <ImagePlus className="text-muted size-8" />
                            <span className="text-muted text-[10px]">
                                No image
                            </span>
                        </div>
                    )}
                </div>

                <div className="min-w-0 flex-1 space-y-2">
                    <input
                        ref={inputRef}
                        type="file"
                        accept={accept}
                        className="hidden"
                        onChange={onChange}
                    />

                    <p className="text-foreground text-sm font-medium">
                        {preview ? "Image uploaded" : "Upload an image"}
                    </p>

                    <p className="text-muted text-xs">
                        {preview
                            ? "You can replace this image anytime."
                            : "Click below to browse your device."}
                    </p>

                    <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
                        <Button
                            type="submit"
                            size="sm"
                            onClick={(event) => {
                                // The button sits inside a form, which choosing a file must not submit.
                                event.preventDefault();
                                inputRef.current?.click();
                            }}
                        >
                            <Upload className="mr-2 size-4" />
                            {preview ? "Change Image" : "Choose Image"}
                        </Button>

                        {preview && onRemove && (
                            <Button
                                type="cancel"
                                size="sm"
                                onClick={onRemove}
                            >
                                <X className="mr-2 size-4" />
                                Remove
                            </Button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
