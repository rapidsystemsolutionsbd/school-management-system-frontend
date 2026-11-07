
interface IRemovedFeeSubhead {
    id: string;
    name: string;
};
interface IRemovedFee {
    id: string;
    name: string;
    removedFeeSubhead: IRemovedFeeSubhead[];
};
export interface IFeeSubHeadRemoveResponse {
    id: string;
    studentId: string;
    name: string;
    roll: string;
    removedFee: IRemovedFee[];
}

export interface IFeeSubHeadRemoveListDeleteRequest {
    studentId: string;
    removedFee: {
        feeHeadId: string;
        removedFeeSubhead: string[];
    }[];
}