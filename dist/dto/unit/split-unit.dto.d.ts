import { Types } from "mongoose";
export declare class SplitUnitDto {
    readonly _id: Types.ObjectId;
    readonly date: string;
    readonly quantity: number;
    readonly splitQuantity: number;
    readonly splitLocation: string;
    readonly rack: string;
    readonly shelf: string;
    readonly remarks: string;
}
