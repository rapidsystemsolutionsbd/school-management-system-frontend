export interface IFeeAmountConfig {
    feeHeadId: string;
    feeHeadName: string;
    feeSubHead: string;
    feeSubHeadName: string;
    feeAmount: number;
    fineAmount: number;
    payableDate: string;
    paymentLastDate: string;
}
export interface IFilterFeeAmount {
    yearId: string,
    classId: string,
    versionId: string,
    groupId: string,
    // "payableDate": "2026-12-29",
    // "paymentLastDate": "2026-12-29"
}