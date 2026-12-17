import { Leg } from "src/schemas/aircraft/leg.schema";
import { Cfm56Limit } from "src/schemas/engine/cfm56Limit.schema";
import { Ecm } from "src/schemas/engine/ecm.schema";
import { EngineHistory } from "src/schemas/engine/engineHistory.schema";
export declare class CreateEngineDto {
    readonly type: string;
    readonly thrust: string;
    readonly msn: string;
    readonly manufDate: string;
    readonly manuf: string;
    initFh: string;
    initFc: string;
    readonly tsn: string;
    readonly csn: string;
    readonly engineHistory: EngineHistory;
    readonly lastOverhaulDate: string;
    readonly tsnAtLastOverhaul: string;
    readonly csnAtLastOverhaul: string;
    readonly limits: [Cfm56Limit];
    readonly legs: [Leg];
    readonly ecm: [Ecm];
}
