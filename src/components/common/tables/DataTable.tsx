"use client";

import * as React from "react";
import { Pencil, Trash2, Eye, Printer } from "lucide-react";
import { cn } from "@/lib/utils";
import { TablePagination } from "./TablePagination";
import { IPagination } from "@/lib/api.types";

/* =========================
   Column
========================= */

export interface TableColumn<T> {
    key: keyof T | string;
    header: string;

    className?: string;

    render?: (value: unknown, row: T, index: number) => React.ReactNode;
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


export interface TablePaginationConfig extends IPagination {
    onPageChange: (page: number) => void;
    onPageSizeChange: (pageSize: number) => void;
}


/* =========================
   DataTable Props
========================= */

export interface DataTableProps<T extends object> {
    data: T[];
    columns: TableColumn<T>[];
    actions?: TableActions<T>;
    loading?: boolean;
    emptyMessage?: string;
    rowKey?: keyof T;
    className?: string;
    pagination: TablePaginationConfig;
    /** Own buttons for the Actions column, instead of `actions`. */
    rowActions?: (row: T) => React.ReactNode;
    /** When given, rows are shown as these cards on small screens. */
    mobileCard?: (row: T) => React.ReactNode;
}

/* =========================
   DataTable
========================= */

export function DataTable<T extends object>({ data, columns, actions, loading = false, emptyMessage = "No data found.", rowKey, className, pagination, rowActions, mobileCard }: DataTableProps<T>) {

    /* =========================
       Actions
    ========================= */

    const hasActions = !!rowActions || (!!actions && (!!actions.view || !!actions.edit || !!actions.delete || !!actions.print));


    return (
        <div className={cn("w-full overflow-hidden", "border-border rounded-lg border", "bg-card", className)}>
            {/* =========================
                Table Wrapper
            ========================= */}

            {mobileCard && !loading && data.length > 0 && (
                <ul className="divide-border divide-y md:hidden">
                    {data.map((row, index) => (
                        <li key={rowKey ? String(row[rowKey]) : index} className="p-4">
                            {mobileCard(row)}
                        </li>
                    ))}
                </ul>
            )}

            <div className={cn("w-full overflow-x-auto", mobileCard && !loading && data.length > 0 && "hidden md:block")}>
                <table className="w-full min-w-max border-collapse">
                    {/* =========================
                        Header
                    ========================= */}

                    <thead>
                        <tr className="border-border bg-muted-background border-b">
                            {columns.map((column) => (
                                <th key={String(column.key)} className={cn("whitespace-nowrap", "px-4 py-3", "text-left", "text-sm font-semibold", "text-foreground", column.className)}>
                                    {column.header}
                                </th>
                            ))}

                            {hasActions && <th className="text-foreground px-4 py-3 text-right text-sm font-semibold whitespace-nowrap">Actions</th>}
                        </tr>
                    </thead>

                    {/* =========================
                        Body
                    ========================= */}

                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan={columns.length + (hasActions ? 1 : 0)} className="text-muted px-4 py-12 text-center text-sm">
                                    <div className="flex items-center justify-center gap-2">
                                        <span className="border-primary size-4 animate-spin rounded-full border-2 border-t-transparent" />
                                        Loading...
                                    </div>
                                </td>
                            </tr>
                        ) : data.length === 0 ? (
                            <tr>
                                <td colSpan={columns.length + (hasActions ? 1 : 0)} className="text-muted px-4 py-12 text-center text-sm">
                                    {emptyMessage}
                                </td>
                            </tr>
                        ) : (
                            data.map((row, index) => {
                                const serialNumber =
                                    (pagination.page - 1) * pagination.pageSize + index + 1;
                                const rowId = rowKey ? String(row[rowKey]) : index;

                                return (
                                    <tr key={index} className="border-border hover:bg-muted-background/50 border-b transition-colors last:border-b-0">
                                        {/* =========================
                                                Columns
                                            ========================= */}
                                        {columns.map((column) => {
                                            const value = row[column.key as keyof T];

                                            return (
                                                <td
                                                    key={String(column.key)}
                                                    className={cn(
                                                        "px-4 py-3",
                                                        "text-sm",
                                                        "text-foreground",
                                                        column.className
                                                    )}
                                                >
                                                    {column.key === "sl"
                                                        ? serialNumber
                                                        : column.render
                                                            ? column.render(value, row, index)
                                                            : String(value ?? "-")}
                                                </td>
                                            );
                                        })}

                                        {/* =========================
                                                Actions
                                            ========================= */}

                                        {hasActions && (
                                            <td className="px-4 py-3">
                                                <div className="flex items-center justify-end gap-1">
                                                    {rowActions?.(row)}

                                                    {/* View */}

                                                    {actions?.view && (
                                                        <button
                                                            type="button"
                                                            onClick={() => actions.view?.(row)}
                                                            className="text-info hover:bg-info/10 inline-flex size-8 cursor-pointer items-center justify-center rounded-md transition-colors"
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
                                                            onClick={() => actions.edit?.(row)}
                                                            className="text-primary hover:bg-primary/10 inline-flex size-8 cursor-pointer items-center justify-center rounded-md transition-colors"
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
                                                            onClick={() => actions.print?.(row)}
                                                            className="text-muted hover:bg-muted-background inline-flex size-8 cursor-pointer items-center justify-center rounded-md transition-colors"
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
                                                            onClick={() => actions.delete?.(row)}
                                                            className="text-danger hover:bg-danger/10 inline-flex size-8 cursor-pointer items-center justify-center rounded-md transition-colors"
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
                            })
                        )}
                    </tbody>
                </table>
            </div>

            {/* =========================
                Pagination
            ========================= */}

            {pagination && <TablePagination pagination={pagination} />}
        </div>
    );
}
