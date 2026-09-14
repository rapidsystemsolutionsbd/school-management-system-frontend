"use client";

import * as React from "react";
import {
    ChevronLeft,
    ChevronRight,
} from "lucide-react";

import { cn } from "@/lib/utils";

export interface TablePaginationProps {
    page: number;
    totalItems: number;
    pageSize: number;
    pageSizeOptions?: number[];

    onPageChange: (page: number) => void;
    onPageSizeChange: (pageSize: number) => void;

    className?: string;
}

export function TablePagination({
    page,
    totalItems,
    pageSize,
    pageSizeOptions = [10, 20, 50, 100],
    onPageChange,
    onPageSizeChange,
    className,
}: TablePaginationProps) {
    const totalPages = Math.max(
        1,
        Math.ceil(totalItems / pageSize)
    );

    const safePage = Math.min(
        Math.max(page, 1),
        totalPages
    );

    const startItem =
        totalItems === 0
            ? 0
            : (safePage - 1) * pageSize + 1;

    const endItem = Math.min(
        safePage * pageSize,
        totalItems
    );

    /*
     * Generate page numbers.
     *
     * Example:
     * 1 2 3 4 5
     *
     * For large number:
     * 1 ... 4 5 6 ... 20
     */

    const getPages = (): (
        | number
        | "ellipsis-left"
        | "ellipsis-right"
    )[] => {
        if (totalPages <= 7) {
            return Array.from(
                { length: totalPages },
                (_, index) => index + 1
            );
        }

        if (safePage <= 4) {
            return [
                1,
                2,
                3,
                4,
                5,
                "ellipsis-right",
                totalPages,
            ];
        }

        if (safePage >= totalPages - 3) {
            return [
                1,
                "ellipsis-left",
                totalPages - 4,
                totalPages - 3,
                totalPages - 2,
                totalPages - 1,
                totalPages,
            ];
        }

        return [
            1,
            "ellipsis-left",
            safePage - 1,
            safePage,
            safePage + 1,
            "ellipsis-right",
            totalPages,
        ];
    };

    const pages = getPages();

    const handlePageSizeChange = (
        event: React.ChangeEvent<HTMLSelectElement>
    ) => {
        const newPageSize = Number(
            event.target.value
        );

        onPageSizeChange(newPageSize);

        /*
         * When page size changes,
         * always go back to first page.
         */
        onPageChange(1);
    };

    if (totalItems === 0) {
        return null;
    }

    return (
        <div
            className={cn(
                "flex flex-col gap-4",
                "border-t border-border",
                "bg-card px-4 py-4",
                "lg:flex-row lg:items-center",
                "lg:justify-between",
                className
            )}
        >
            {/* =========================
                Left Side
            ========================= */}

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                {/* Per Page */}

                <div className="flex items-center gap-2">
                    <label
                        htmlFor="table-page-size"
                        className="text-sm text-muted"
                    >
                        Per page
                    </label>

                    <select
                        id="table-page-size"
                        value={pageSize}
                        onChange={
                            handlePageSizeChange
                        }
                        className="
                            h-9
                            rounded-md
                            border
                            border-input
                            bg-background
                            px-2
                            text-sm
                            text-foreground
                            outline-none
                            transition-colors
                            focus:border-input
                        "
                    >
                        {pageSizeOptions.map(
                            (option) => (
                                <option
                                    key={option}
                                    value={option}
                                >
                                    {option}
                                </option>
                            )
                        )}
                    </select>
                </div>

                {/* Result Information */}

                <p className="text-sm text-muted">
                    Showing{" "}
                    <span className="font-medium text-foreground">
                        {startItem}
                    </span>{" "}
                    to{" "}
                    <span className="font-medium text-foreground">
                        {endItem}
                    </span>{" "}
                    of{" "}
                    <span className="font-medium text-foreground">
                        {totalItems}
                    </span>{" "}
                    results
                </p>
            </div>

            {/* =========================
                Right Side
            ========================= */}

            <div className="flex items-center gap-1">
                {/* Previous */}

                <button
                    type="button"
                    disabled={safePage === 1}
                    onClick={() =>
                        onPageChange(
                            safePage - 1
                        )
                    }
                    className="
                        inline-flex
                        size-9
                        items-center
                        justify-center
                        rounded-md
                        border
                        border-border
                        text-foreground
                        transition-colors
                        hover:bg-muted-background
                        disabled:pointer-events-none
                        disabled:opacity-40
                        cursor-pointer
                    "
                    aria-label="Previous page"
                >
                    <ChevronLeft className="size-4" />
                </button>

                {/* Page Numbers */}

                {pages.map(
                    (pageNumber, index) => {
                        if (
                            pageNumber ===
                            "ellipsis-left" ||
                            pageNumber ===
                            "ellipsis-right"
                        ) {
                            return (
                                <span
                                    key={`${pageNumber}-${index}`}
                                    className="
                                        inline-flex
                                        size-9
                                        items-center
                                        justify-center
                                        text-sm
                                        text-muted
                                    "
                                >
                                    ...
                                </span>
                            );
                        }

                        return (
                            <button
                                key={pageNumber}
                                type="button"
                                onClick={() =>
                                    onPageChange(
                                        pageNumber
                                    )
                                }
                                className={cn(
                                    "inline-flex size-9",
                                    "items-center justify-center",
                                    "rounded-md border",
                                    "text-sm font-medium",
                                    "transition-colors",
                                    "cursor-pointer",
                                    pageNumber ===
                                        safePage
                                        ? `
                                            border-primary
                                            bg-primary
                                            text-primary-foreground
                                        `
                                        : `
                                            border-border
                                            text-foreground
                                            hover:bg-muted-background
                                        `
                                )}
                            >
                                {pageNumber}
                            </button>
                        );
                    }
                )}

                {/* Next */}

                <button
                    type="button"
                    disabled={
                        safePage === totalPages
                    }
                    onClick={() =>
                        onPageChange(
                            safePage + 1
                        )
                    }
                    className="
                        inline-flex
                        size-9
                        items-center
                        justify-center
                        rounded-md
                        border
                        border-border
                        text-foreground
                        transition-colors
                        hover:bg-muted-background
                        disabled:pointer-events-none
                        disabled:opacity-40
                        cursor-pointer
                    "
                    aria-label="Next page"
                >
                    <ChevronRight className="size-4" />
                </button>
            </div>
        </div>
    );
}