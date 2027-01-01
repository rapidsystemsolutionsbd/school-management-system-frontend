import { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { toast } from "react-toastify";

export const getApiErrorStatus = (error: unknown): number | undefined => {
    if (typeof error !== "object" || error === null || !("status" in error)) return undefined;

    const { status, originalStatus } = error as { status: unknown; originalStatus?: number };

    return typeof status === "number" ? status : originalStatus;
};

const getApiErrorData = (error: unknown) => {
    if (typeof error !== "object" || error === null) return undefined;

    const { data } = error as FetchBaseQueryError;

    return typeof data === "object" && data !== null ? (data as { message?: string; detail?: string; errors?: Record<string, string[]> }) : undefined;
};

export const getApiErrorText = (error: unknown): string => {
    const status = getApiErrorStatus(error);

    if (status === 403) return "You don't have access to do this.";

    const data = getApiErrorData(error);
    const fieldMessages = data?.errors ? Object.values(data.errors).flat().join(" ") : "";

    if (status === 400 && fieldMessages) return fieldMessages;

    return data?.message || data?.detail || (status === 404 ? "Not found." : "Something went wrong!");
};

/** Field errors of a 400 response, keyed by the field name the API uses. */
export const getApiFieldErrors = (error: unknown): [string, string][] =>
    Object.entries(getApiErrorData(error)?.errors ?? {}).map(([field, messages]) => [field, [messages].flat().join(" ")]);

export const getApiErrorMessage = (error: unknown): void => {
    toast.error(getApiErrorText(error));
};
