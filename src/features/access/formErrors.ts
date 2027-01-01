import type { FieldValues, Path, UseFormSetError } from "react-hook-form";

import { getApiErrorMessage, getApiFieldErrors } from "@/lib/ApiErrorHandle";

/** Shows a failed save: field errors under their fields, and a toast with the reason. */
export function showFormError<T extends FieldValues>(error: unknown, setError: UseFormSetError<T>, fields: readonly Path<T>[]) {
    for (const [key, message] of getApiFieldErrors(error)) {
        const field = fields.find((name) => name.toLowerCase() === key.toLowerCase());

        if (field) setError(field, { message });
    }

    getApiErrorMessage(error);
}
