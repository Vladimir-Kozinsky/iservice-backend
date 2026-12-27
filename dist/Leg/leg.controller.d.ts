/// <reference types="multer" />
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
import { LegService } from './leg.service';
import { CreateLegDto } from 'src/dto/leg/create-leg.dto';
import { Types } from 'mongoose';
import { GetLegsDto } from 'src/dto/leg/get-legs.dto';
import { GetPrintLegsDto } from 'src/dto/leg/get-print-legs.dto';
import { Leg } from 'src/schemas/leg/leg.schema';
export declare class LegController {
    private readonly legService;
    constructor(legService: LegService);
    getAircafts(getLegsDto: GetLegsDto): Promise<{
        totalPages: number;
        currentPage: number;
        legs: Leg[];
    }>;
    getLastTenLegs(getLastTenLegsDto: {
        aircraft: string;
    }): Promise<Leg[]>;
    getPrintLegs(getPrintLegsDto: GetPrintLegsDto): Promise<Leg[]>;
    createLeg(createLegDto: CreateLegDto): Promise<import("mongoose").Document<unknown, {}, import("../schemas/aircraft/aircraft.schema").Aircraft> & import("../schemas/aircraft/aircraft.schema").Aircraft & Required<{
        _id: Types.ObjectId;
    }>>;
    deleteLeg(deleteLegDto: Leg): Promise<Types.ObjectId>;
    recognize(file: Express.Multer.File): Promise<{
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
}
