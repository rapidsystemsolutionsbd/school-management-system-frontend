"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import type { TablePaginationConfig } from "./DataTable";

export interface TablePaginationProps {
    pagination: TablePaginationConfig;
    pageSizeOptions?: number[];
    className?: string;
}

export function TablePagination({
    pagination,
    pageSizeOptions = [10, 20, 50, 100],
    className,
}: TablePaginationProps) {
    const {
        page,
        totalCount,
        totalPages,
        pageSize,
        onPageChange,
        onPageSizeChange,
    } = pagination;

    const safePage = Math.min(Math.max(page, 1), Math.max(totalPages, 1));

    const startItem =
        totalCount === 0 ? 0 : (safePage - 1) * pageSize + 1;

    const endItem = Math.min(safePage * pageSize, totalCount);

    const getPages = (): (number | "ellipsis-left" | "ellipsis-right")[] => {
        if (totalPages <= 7) {
            return Array.from(
                { length: totalPages },
                (_, index) => index + 1
            );
        }

        if (safePage <= 4) {
            return [1, 2, 3, 4, 5, "ellipsis-right", totalPages];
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

    const handlePageSizeChange = (
        event: React.ChangeEvent<HTMLSelectElement>
    ) => {
        onPageSizeChange(Number(event.target.value));
        onPageChange(1);
    };

    if (totalCount === 0) return null;

    return (
        <div
            className={cn(
                "flex flex-col gap-4",
                "border-border border-t",
                "bg-card px-4 py-4",
                "lg:flex-row lg:items-center",
                "lg:justify-between",
                className
            )}
        >
            {/* Left Side */}

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2">
                    <label
                        htmlFor="table-page-size"
                        className="text-muted text-sm"
                    >
                        Per page
                    </label>

                    <select
                        id="table-page-size"
                        value={pageSize}
                        onChange={handlePageSizeChange}
                        className="border-input bg-background text-foreground h-9 rounded-md border px-2 text-sm outline-none"
                    >
                        {pageSizeOptions.map((option) => (
                            <option key={option} value={option}>
                                {option}
                            </option>
                        ))}
                    </select>
                </div>

                <p className="text-muted text-sm">
                    Showing{" "}
                    <span className="text-foreground font-medium">
                        {startItem}
                    </span>{" "}
                    to{" "}
                    <span className="text-foreground font-medium">
                        {endItem}
                    </span>{" "}
                    of{" "}
                    <span className="text-foreground font-medium">
                        {totalCount}
                    </span>{" "}
                    results
                </p>
            </div>

            {/* Right Side */}

            <div className="flex items-center gap-1">
                <button
                    type="button"
                    disabled={safePage === 1}
                    onClick={() => onPageChange(safePage - 1)}
                    className="border-border text-foreground hover:bg-muted-background inline-flex size-9 items-center justify-center rounded-md border disabled:pointer-events-none disabled:opacity-40"
                    aria-label="Previous page"
                >
                    <ChevronLeft className="size-4" />
                </button>

                {getPages().map((pageNumber, index) => {
                    if (typeof pageNumber !== "number") {
                        return (
                            <span
                                key={`${pageNumber}-${index}`}
                                className="text-muted inline-flex size-9 items-center justify-center text-sm"
                            >
                                ...
                            </span>
                        );
                    }

                    return (
                        <button
                            key={pageNumber}
                            type="button"
                            onClick={() => onPageChange(pageNumber)}
                            className={cn(
                                "inline-flex size-9 items-center justify-center rounded-md border text-sm font-medium transition-colors",
                                pageNumber === safePage
                                    ? "border-primary bg-primary text-primary-foreground"
                                    : "border-border text-foreground hover:bg-muted-background"
                            )}
                        >
                            {pageNumber}
                        </button>
                    );
                })}

                <button
                    type="button"
                    disabled={safePage === totalPages}
                    onClick={() => onPageChange(safePage + 1)}
                    className="border-border text-foreground hover:bg-muted-background inline-flex size-9 items-center justify-center rounded-md border disabled:pointer-events-none disabled:opacity-40"
                    aria-label="Next page"
                >
                    <ChevronRight className="size-4" />
                </button>
            </div>
        </div>
    );
}