import { IFeeSubHeadSetupSchemaForm } from "./fee-sub-head-setup.schema";
import type { IFeeSubHeadSetupSchema, } from "./fee-sub-head-setup.types";

export const getFeeSubHeadDefaultValues = (
    feeHeadItem?: IFeeSubHeadSetupSchema | null
): IFeeSubHeadSetupSchemaForm => ({
    feeSubHeadName: feeHeadItem?.feeSubHeadName ?? "",
    sl: feeHeadItem ? String(feeHeadItem.sl) : "",
    isActive: feeHeadItem?.isActive ?? true,
});
