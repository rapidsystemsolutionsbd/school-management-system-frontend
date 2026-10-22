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