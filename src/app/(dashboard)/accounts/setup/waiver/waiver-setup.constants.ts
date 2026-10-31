import { IWaiverSetupSchemaForm } from "./waiver-setup.schema";
import { IWaiverSetupSchema } from "./waiver-setup.types";

export const getWaiverDefaultValues = (
    waiverItem?: IWaiverSetupSchema | null
): IWaiverSetupSchemaForm => ({
    waiverName: waiverItem?.waiverName ?? "",
    sl: waiverItem ? String(waiverItem.sl) : "",
    isActive: waiverItem?.isActive ?? true,
});
