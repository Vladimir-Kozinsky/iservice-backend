/// <reference types="node" />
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
import { ConfigService } from '@nestjs/config';
import { Model, Types } from 'mongoose';
import { CreateLegDto } from 'src/dto/leg/create-leg.dto';
import { GetLegsDto } from 'src/dto/leg/get-legs.dto';
import { GetPrintLegsDto } from 'src/dto/leg/get-print-legs.dto';
import { Aircraft } from 'src/schemas/aircraft/aircraft.schema';
import { Engine } from 'src/schemas/engine/engine.schema';
import { Gear } from 'src/schemas/gear/gear.schema';
import { Leg } from 'src/schemas/leg/leg.schema';
export declare class LegService {
    private readonly legModel;
    private readonly aircraftModel;
    private readonly engineModel;
    private readonly gearModel;
    private readonly configService;
    private readonly logger;
    private readonly client;
    private readonly modelId;
    constructor(legModel: Model<Leg>, aircraftModel: Model<Aircraft>, engineModel: Model<Engine>, gearModel: Model<Gear>, configService: ConfigService);
    getLegs(getLegsDto: GetLegsDto): Promise<{
        totalPages: number;
        currentPage: number;
        legs: Leg[];
    }>;
    getLastTenLegs(aircraftMsn: string): Promise<Leg[]>;
    getPrintLegs(getPrintLegsDto: GetPrintLegsDto): Promise<Leg[]>;
    createLeg(createLegDto: CreateLegDto): Promise<import("mongoose").Document<unknown, {}, Aircraft> & Aircraft & Required<{
        _id: Types.ObjectId;
    }>>;
    deleteLeg(deleteLegDto: Leg): Promise<Types.ObjectId>;
    private sortLegs;
    private reculcFhFc;
    private reculcLegsFhFc;
    private reculcEngineLLP;
    private reculcGearLLP;
    recognize(file: Buffer): Promise<{
        type: {
            value: any;
            confidence: any;
        };
        regNumber: {
            value: any;
            confidence: any;
        };
        logNumber: {
            value: any;
            confidence: any;
        };
        depDate: {
            value: any;
            confidence: any;
        };
        flightNumber: {
            value: any;
            confidence: any;
        };
        from: {
            value: any;
            confidence: any;
        };
        to: {
            value: any;
            confidence: any;
        };
        blockOff: {
            value: string;
            rawValue: any;
            requiresReview: boolean;
            confidence: any;
        };
        takeOff: {
            value: string;
            rawValue: any;
            requiresReview: boolean;
            confidence: any;
        };
        landing: {
            value: string;
            rawValue: any;
            requiresReview: boolean;
            confidence: any;
        };
        blockOn: {
            value: string;
            rawValue: any;
            requiresReview: boolean;
            confidence: any;
        };
        oilLeft: {
            value: any;
            confidence: any;
        };
        oilRight: {
            value: any;
            confidence: any;
        };
    }>;
    private normalizeTime;
}
