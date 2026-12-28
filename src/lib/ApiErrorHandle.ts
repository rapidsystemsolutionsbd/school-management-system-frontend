import { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { toast } from "react-toastify";

export const getApiErrorMessage = (error: unknown): void => {
    let message = "Something went wrong!";
    console.log(error)
    if (
        typeof error === "object" &&
        error !== null &&
        "status" in error
    ) {
        const apiError = error as FetchBaseQueryError;

        if (
            typeof apiError.data === "object" &&
            apiError.data !== null &&
            "detail" in apiError.data
        ) {
            message = String(apiError.data.detail);
        }
    }

    toast.error(message);
};