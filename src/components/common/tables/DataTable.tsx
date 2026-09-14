
"use client";

import * as React from "react";

import {
    Pencil,
    Trash2,
    Eye,
    Printer,
} from "lucide-react";

import { cn } from "@/lib/utils";

import {
    TablePagination,
} from "./TablePagination";

/* =========================
   Column
========================= */

export interface TableColumn<T> {
    key: keyof T | string;
    header: string;

    className?: string;

    render?: (
        value: unknown,
        row: T,
        index: number
    ) => React.ReactNode;
}

/* =========================
   Actions
========================= */

export interface TableActions<T> {
    view?: (row: T) => void;
    edit?: (row: T) => void;
    delete?: (row: T) => void;
    print?: (row: T) => void;
}

/* =========================
   Pagination
========================= */

export interface ClientPaginationConfig {
    mode: "client";

    pageSize?: number;

    pageSizeOptions?: number[];
}

export interface ServerPaginationConfig {
    mode: "server";

    page: number;

    pageSize: number;

    total: number;

    pageSizeOptions?: number[];

    onPageChange: (page: number) => void;

    onPageSizeChange: (
        pageSize: number
    ) => void;
}

export type TablePaginationConfig =
    | ClientPaginationConfig
    | ServerPaginationConfig;

/* =========================
   DataTable Props
========================= */

export interface DataTableProps<
    T extends object
> {
    data: T[];

    columns: TableColumn<T>[];

    actions?: TableActions<T>;

    loading?: boolean;

    emptyMessage?: string;

    rowKey?: keyof T;

    className?: string;

    pagination?: TablePaginationConfig;
}

/* =========================
   DataTable
========================= */

export function DataTable<
    T extends object
>({
    data,
    columns,
    actions,
    loading = false,
    emptyMessage = "No data found.",
    rowKey,
    className,
    pagination,
}: DataTableProps<T>) {
    /* =========================
       Actions
    ========================= */

    const hasActions =
        !!actions &&
        (!!actions.view ||
            !!actions.edit ||
            !!actions.delete ||
            !!actions.print);

    /* =========================
       Client Pagination State
    ========================= */

    const [
        clientPage,
        setClientPage,
    ] = React.useState(1);

    const [
        clientPageSize,
        setClientPageSize,
    ] = React.useState(
        pagination?.mode === "client"
            ? pagination.pageSize ?? 10
            : 10
    );

    /* =========================
       Pagination Mode
    ========================= */

    const isClientPagination =
        pagination?.mode === "client";

    const isServerPagination =
        pagination?.mode === "server";

    /* =========================
       Active Pagination
    ========================= */

    const activePage =
        isServerPagination
            ? pagination.page
            : clientPage;

    const activePageSize =
        isServerPagination
            ? pagination.pageSize
            : clientPageSize;

    const totalItems =
        isServerPagination
            ? pagination.total
            : data.length;

    /* =========================
       Client Pagination
    ========================= */

    const paginatedData =
        isClientPagination
            ? data.slice(
                (clientPage - 1) *
                clientPageSize,
                clientPage *
                clientPageSize
            )
            : data;

    /* =========================
       Page Change
    ========================= */

    const handlePageChange = (
        newPage: number
    ) => {
        if (isServerPagination) {
            pagination.onPageChange(
                newPage
            );

            return;
        }

        const totalPages = Math.max(
            1,
            Math.ceil(
                data.length /
                clientPageSize
            )
        );

        const safePage = Math.min(
            Math.max(newPage, 1),
            totalPages
        );

        setClientPage(safePage);
    };

    /* =========================
       Page Size Change
    ========================= */

    const handlePageSizeChange = (
        newPageSize: number
    ) => {
        if (isServerPagination) {
            pagination.onPageSizeChange(
                newPageSize
            );

            return;
        }

        setClientPageSize(
            newPageSize
        );

        setClientPage(1);
    };

    /* =========================
       Render
    ========================= */

    return (
        <div
            className={cn(
                "w-full overflow-hidden",
                "rounded-lg border border-border",
                "bg-card",
                className
            )}
        >
            {/* =========================
                Table Wrapper
            ========================= */}

            <div className="w-full overflow-x-auto">
                <table className="w-full min-w-max border-collapse">

                    {/* =========================
                        Header
                    ========================= */}

                    <thead>
                        <tr className="border-b border-border bg-muted-background">

                            {columns.map(
                                (column) => (
                                    <th
                                        key={String(
                                            column.key
                                        )}
                                        className={cn(
                                            "whitespace-nowrap",
                                            "px-4 py-3",
                                            "text-left",
                                            "text-sm font-semibold",
                                            "text-foreground",
                                            column.className
                                        )}
                                    >
                                        {
                                            column.header
                                        }
                                    </th>
                                )
                            )}

                            {hasActions && (
                                <th
                                    className="
                                        whitespace-nowrap
                                        px-4
                                        py-3
                                        text-right
                                        text-sm
                                        font-semibold
                                        text-foreground
                                    "
                                >
                                    Actions
                                </th>
                            )}
                        </tr>
                    </thead>

                    {/* =========================
                        Body
                    ========================= */}

                    <tbody>
                        {loading ? (
                            <tr>
                                <td
                                    colSpan={
                                        columns.length +
                                        (hasActions
                                            ? 1
                                            : 0)
                                    }
                                    className="
                                        px-4
                                        py-12
                                        text-center
                                        text-sm
                                        text-muted
                                    "
                                >
                                    <div className="flex items-center justify-center gap-2">
                                        <span
                                            className="
                                                size-4
                                                animate-spin
                                                rounded-full
                                                border-2
                                                border-primary
                                                border-t-transparent
                                            "
                                        />

                                        Loading...
                                    </div>
                                </td>
                            </tr>
                        ) : paginatedData.length ===
                            0 ? (
                            <tr>
                                <td
                                    colSpan={
                                        columns.length +
                                        (hasActions
                                            ? 1
                                            : 0)
                                    }
                                    className="
                                        px-4
                                        py-12
                                        text-center
                                        text-sm
                                        text-muted
                                    "
                                >
                                    {emptyMessage}
                                </td>
                            </tr>
                        ) : (
                            paginatedData.map(
                                (
                                    row,
                                    index
                                ) => {
                                    const rowId =
                                        rowKey
                                            ? String(
                                                row[
                                                rowKey
                                                ]
                                            )
                                            : index;

                                    return (
                                        <tr
                                            key={
                                                rowId
                                            }
                                            className="
                                                border-b
                                                border-border
                                                transition-colors
                                                hover:bg-muted-background/50
                                                last:border-b-0
                                            "
                                        >
                                            {/* =========================
                                                Columns
                                            ========================= */}

                                            {columns.map(
                                                (
                                                    column
                                                ) => {
                                                    const value =
                                                        row[
                                                        column.key as keyof T
                                                        ];

                                                    return (
                                                        <td
                                                            key={String(
                                                                column.key
                                                            )}
                                                            className={cn(
                                                                "px-4 py-3",
                                                                "text-sm",
                                                                "text-foreground",
                                                                column.className
                                                            )}
                                                        >
                                                            {column.render
                                                                ? column.render(
                                                                    value,
                                                                    row,
                                                                    index
                                                                )
                                                                : String(
                                                                    value ??
                                                                    "-"
                                                                )}
                                                        </td>
                                                    );
                                                }
                                            )}

                                            {/* =========================
                                                Actions
                                            ========================= */}

                                            {hasActions && (
                                                <td className="px-4 py-3">
                                                    <div className="flex items-center justify-end gap-1">

                                                        {/* View */}

                                                        {actions?.view && (
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    actions.view?.(
                                                                        row
                                                                    )
                                                                }
                                                                className="
                                                                    inline-flex
                                                                    size-8
                                                                    items-center
                                                                    justify-center
                                                                    rounded-md
                                                                    text-info
                                                                    transition-colors
                                                                    hover:bg-info/10
                                                                    cursor-pointer
                                                                "
                                                                title="View"
                                                                aria-label="View"
                                                            >
                                                                <Eye className="size-4" />
                                                            </button>
                                                        )}

                                                        {/* Edit */}

                                                        {actions?.edit && (
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    actions.edit?.(
                                                                        row
                                                                    )
                                                                }
                                                                className="
                                                                    inline-flex
                                                                    size-8
                                                                    items-center
                                                                    justify-center
                                                                    rounded-md
                                                                    text-primary
                                                                    transition-colors
                                                                    hover:bg-primary/10
                                                                    cursor-pointer
                                                                "
                                                                title="Edit"
                                                                aria-label="Edit"
                                                            >
                                                                <Pencil className="size-4" />
                                                            </button>
                                                        )}

                                                        {/* Print */}

                                                        {actions?.print && (
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    actions.print?.(
                                                                        row
                                                                    )
                                                                }
                                                                className="
                                                                    inline-flex
                                                                    size-8
                                                                    items-center
                                                                    justify-center
                                                                    rounded-md
                                                                    text-muted
                                                                    transition-colors
                                                                    hover:bg-muted-background
                                                                    cursor-pointer
                                                                "
                                                                title="Print"
                                                                aria-label="Print"
                                                            >
                                                                <Printer className="size-4" />
                                                            </button>
                                                        )}

                                                        {/* Delete */}

                                                        {actions?.delete && (
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    actions.delete?.(
                                                                        row
                                                                    )
                                                                }
                                                                className="
                                                                    inline-flex
                                                                    size-8
                                                                    items-center
                                                                    justify-center
                                                                    rounded-md
                                                                    text-danger
                                                                    transition-colors
                                                                    hover:bg-danger/10
                                                                    cursor-pointer
                                                                "
                                                                title="Delete"
                                                                aria-label="Delete"
                                                            >
                                                                <Trash2 className="size-4" />
                                                            </button>
                                                        )}

                                                    </div>
                                                </td>
                                            )}
                                        </tr>
                                    );
                                }
                            )
                        )}
                    </tbody>
                </table>
            </div>

            {/* =========================
                Pagination
            ========================= */}

            {pagination && (
                <TablePagination
                    page={activePage}
                    totalItems={totalItems}
                    pageSize={activePageSize}
                    pageSizeOptions={
                        pagination.pageSizeOptions
                    }
                    onPageChange={
                        handlePageChange
                    }
                    onPageSizeChange={
                        handlePageSizeChange
                    }
                />
            )}
        </div>
    );
}
