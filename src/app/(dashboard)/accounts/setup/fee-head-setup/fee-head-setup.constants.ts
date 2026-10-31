import { IFeeHeadSetupSchemaForm } from "./fee-head-setup.schema";
import type { IFeeHeadSetupSchema, } from "./fee-head-setup.types";

export const getFeeHeadDefaultValues = (
    feeHeadItem?: IFeeHeadSetupSchema | null
): IFeeHeadSetupSchemaForm => ({
    feeHeadName: feeHeadItem?.feeHeadName ?? "",
    sl: feeHeadItem ? String(feeHeadItem.sl) : "",
    isActive: feeHeadItem?.isActive ?? true,
});
