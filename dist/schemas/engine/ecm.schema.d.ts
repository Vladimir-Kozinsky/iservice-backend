/// <reference types="mongoose/types/aggregate" />
/// <reference types="mongoose/types/callback" />
/// <reference types="mongoose/types/collection" />
/// <reference types="mongoose/types/connection" />
/// <reference types="mongoose/types/cursor" />
/// <reference types="mongoose/types/document" />
/// <reference types="mongoose/types/error" />
/// <reference types="mongoose/types/expressions" />
/// <reference types="mongoose/types/helpers" />
/// <reference types="mongoose/types/middlewares" />
/// <reference types="mongoose/types/indexes" />
/// <reference types="mongoose/types/models" />
/// <reference types="mongoose/types/mongooseoptions" />
/// <reference types="mongoose/types/pipelinestage" />
/// <reference types="mongoose/types/populate" />
/// <reference types="mongoose/types/query" />
/// <reference types="mongoose/types/schemaoptions" />
/// <reference types="mongoose/types/schematypes" />
/// <reference types="mongoose/types/session" />
/// <reference types="mongoose/types/types" />
/// <reference types="mongoose/types/utility" />
/// <reference types="mongoose/types/validation" />
/// <reference types="mongoose/types/virtuals" />
/// <reference types="mongoose/types/inferschematype" />
import { HydratedDocument, Types } from 'mongoose';
export type EcmDocument = HydratedDocument<Ecm>;
export declare class Ecm {
    _id: Types.ObjectId;
    aircraft: string;
    phase: string;
    date: string;
    ENGINE_BLEED_VALVE_1: number;
    ENGINE_BLEED_VALVE_2: number;
    ISOLATION_VALVE_LEFT: number;
    ECS_PACK_VALVE_1: number;
    ECS_PACK_VALVE_2: number;
    ALTITUDE: number;
    TOTAL_AIR_TEMPERATURE: number;
    COMPUTED_AIR_SPEED: number;
    MACH: number;
    FAN_SPEED_1: number;
    EXHAUST_GAS_TEMP_1: number;
    CORE_SPEED_1: number;
    FUEL_FLOW_1: number;
    OIL_PRESSURE_1: number;
    OIL_TEMPERATURE_1: number;
    FAN_VIB_FRONT_1: number;
    FAN_VIB_REAR_1: number;
    CORE_VIB_FRONT_1: number;
    CORE_VIB_REAR_1: number;
    THROTTLE_LEVER_ANGLE_1: number;
    FAN_SPEED_2: number;
    EXHAUST_GAS_TEMP_2: number;
    CORE_SPEED_2: number;
    FUEL_FLOW_2: number;
    OIL_PRESSURE_2: number;
    OIL_TEMPERATURE_2: number;
    FAN_VIB_FRONT_2: number;
    FAN_VIB_REAR_2: number;
    CORE_VIB_FRONT_2: number;
    CORE_VIB_REAR_2: number;
    THROTTLE_LEVER_ANGLE_2: number;
}
export declare const EcmSchema: import("mongoose").Schema<Ecm, import("mongoose").Model<Ecm, any, any, any, import("mongoose").Document<unknown, any, Ecm> & Omit<Ecm & Required<{
    _id: Types.ObjectId;
}>, never>, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Ecm, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<Ecm>> & Omit<import("mongoose").FlatRecord<Ecm> & Required<{
    _id: Types.ObjectId;
}>, never>>;
