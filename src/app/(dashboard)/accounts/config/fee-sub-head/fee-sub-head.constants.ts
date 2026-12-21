import { IFeeSubHeadConfigForm } from "./fee-sub-head.schema";
import { IFeeSubHeadConfig } from "./fee-sub-head.types";


export const getFeeSubHeadConfigDefaultValues = (
    feeSubHeadConfig?: IFeeSubHeadConfig | null
): IFeeSubHeadConfigForm => {

    return {
        feeHead: feeSubHeadConfig?.feeHead ?? "",
        feeSubHead: feeSubHeadConfig?.feeSubHead ?? "",
    };
};
