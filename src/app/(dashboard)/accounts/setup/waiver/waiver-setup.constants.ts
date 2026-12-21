import { IWaiverSetupForm } from "./waiver-setup.schema";
import { IWaiverSetup } from "./waiver-setup.types";

export const getWaiverDefaultValues = (
    waiverItem?: IWaiverSetup | null
): IWaiverSetupForm => ({
    waiverName: waiverItem?.waiverName ?? "",
    sl: waiverItem ? String(waiverItem.sl) : "",
    isActive: waiverItem?.isActive ?? true,
});
