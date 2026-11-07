export interface IFeeSubHeadRemoveResponse {
    id: string;
    studentId: string;
    name: string;
    roll: string;
    amount: string;
}

export interface IFeeSubHeadRemoveListDeleteRequest {
    studentId: string;
    waiverFee: {
        feeHeadId: string;
        waiverFeeSubhead: string[];
    }[];
}