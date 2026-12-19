import { IPagination } from "@/lib/api.types";
import type {
    IYearSetup,
    IYearSetupForm,
} from "./year-setup.types";

export const getYearDefaultValues = (
    yearItem?: IYearSetup | null
): IYearSetupForm => ({
    yearName: yearItem?.yearName ?? "",
    sl: yearItem ? String(yearItem.sl) : "",
    isActive: yearItem?.isActive ?? true,
});

export const defaultPagination: IPagination = {
    page: 1,
    pageSize: 10,
    totalCount: 0,
    totalPages: 0,
};