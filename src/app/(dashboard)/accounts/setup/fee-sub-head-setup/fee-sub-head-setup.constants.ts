import { IFeeSubHeadSetupForm } from "./fee-sub-head-setup.schema";
import type { IFeeSubHeadSetup, } from "./fee-sub-head-setup.types";

export const getFeeSubHeadDefaultValues = (
    feeHeadItem?: IFeeSubHeadSetup | null
): IFeeSubHeadSetupForm => ({
    feeSubHeadName: feeHeadItem?.feeSubHeadName ?? "",
    sl: feeHeadItem ? String(feeHeadItem.sl) : "",
    isActive: feeHeadItem?.isActive ?? true,
});
