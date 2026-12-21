import { IFeeHeadSetupForm } from "./fee-head-setup.schema";
import type { IFeeHeadSetup, } from "./fee-head-setup.types";

export const getFeeHeadDefaultValues = (
    feeHeadItem?: IFeeHeadSetup | null
): IFeeHeadSetupForm => ({
    feeHeadName: feeHeadItem?.feeHeadName ?? "",
    sl: feeHeadItem ? String(feeHeadItem.sl) : "",
    isActive: feeHeadItem?.isActive ?? true,
});
