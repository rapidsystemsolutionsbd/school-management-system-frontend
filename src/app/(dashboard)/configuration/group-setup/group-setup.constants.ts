import type {
    IGroupSetup,
    IGroupSetupForm,
} from "./group-setup.types";

export const getGroupDefaultValues = (
    groupItem?: IGroupSetup | null
): IGroupSetupForm => ({
    groupName: groupItem?.groupName ?? "",
    sl: groupItem ? String(groupItem.sl) : "",
    isActive: groupItem?.isActive ?? true,
});