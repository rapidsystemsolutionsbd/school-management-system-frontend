import { IFeeSubHeadConfigSchemaForm } from "./fee-sub-head.schema";
import { IFeeSubHeadConfigResponse } from "./fee-sub-head.types";


export const getFeeSubHeadConfigDefaultValues = (
    feeSubHeadConfig?: IFeeSubHeadConfigResponse | null
): IFeeSubHeadConfigSchemaForm => {
    const feeSubHeads = feeSubHeadConfig?.feeSubHead;

    return {
        feeHead: feeSubHeadConfig?.feeHead ?? "",
        feeSubHead: Array.isArray(feeSubHeads)
            ? feeSubHeads
            : feeSubHeads
              ? [feeSubHeads]
              : [],
    };
};
