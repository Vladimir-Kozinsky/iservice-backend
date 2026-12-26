import { Limit } from "src/schemas/aircraft/limit.schema";
import { ApuHistory } from "src/schemas/apu/apuHistory.schema";
export declare class CreateApuDto {
    readonly type: string;
    readonly msn: string;
    readonly manufDate: string;
    manuf: string;
    readonly tsn: string;
    readonly csn: string;
    readonly apuHistory: [ApuHistory];
    readonly overhaulNum: number;
    readonly lastOverhaulDate: string;
    readonly tsnAtLastOverhaul: string;
    readonly csnAtLastOverhaul: string;
    readonly limits: [Limit];
}
