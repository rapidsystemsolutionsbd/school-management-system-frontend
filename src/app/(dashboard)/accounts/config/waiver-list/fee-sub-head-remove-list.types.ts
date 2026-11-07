
interface IRemovedFeeSubhead {
    id: string;
    name: string;
    waiverAmount: number;
};
interface IRemovedFee {
    id: string;
    name: string;
    waiverFeeSubhead: IRemovedFeeSubhead[];
};
export interface IFeeSubHeadRemoveResponse {
    id: string;
    studentId: string;
    name: string;
    roll: string;
    waiverFee: IRemovedFee[];
}

export interface IFeeSubHeadRemoveListDeleteRequest {
    studentId: string;
    waiverFee: {
        feeHeadId: string;
        waiverFeeSubhead: string[];
    }[];
}