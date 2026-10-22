import type {
    IVersionSetup,
    IVersionSetupForm,
} from "./version-setup.types";

export const getVersionDefaultValues = (
    versionItem?: IVersionSetup | null
): IVersionSetupForm => ({
    versionName: versionItem?.versionName ?? "",
    sl: versionItem ? String(versionItem.sl) : "",
    isActive: versionItem?.isActive ?? true,
});