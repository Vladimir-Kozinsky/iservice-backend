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
import { Model } from 'mongoose';
import { AddEcmDataDto } from 'src/dto/aircraft/addEcmData.dto';
import { CreateAircraftDto } from 'src/dto/aircraft/create-aircraft.dto';
import { GetEcmDataDto } from 'src/dto/aircraft/getEcmData.dto';
import { InstallApuDto } from 'src/dto/apu/install-apu.dto';
import { CreateLimitDto } from 'src/dto/create-limit.dto';
import { DeleteLimitDto } from 'src/dto/delete-limit.dto';
import { InstallEngineDto } from 'src/dto/engine/install-engine.dto';
import { InstallGearDto } from 'src/dto/gear/install-gear.dto';
import { Aircraft } from 'src/schemas/aircraft/aircraft.schema';
import { Limit } from 'src/schemas/aircraft/limit.schema';
import { Apu } from 'src/schemas/apu/apu.schema';
import { Ecm } from 'src/schemas/engine/ecm.schema';
import { Engine } from 'src/schemas/engine/engine.schema';
import { Gear } from 'src/schemas/gear/gear.schema';
export declare class AircraftService {
    private readonly aircraftModel;
    private readonly engineModel;
    private readonly apuModel;
    private readonly limitModel;
    private readonly gearModel;
    constructor(aircraftModel: Model<Aircraft>, engineModel: Model<Engine>, apuModel: Model<Apu>, limitModel: Model<Limit>, gearModel: Model<Gear>);
    add(createAircraftDto: CreateAircraftDto): Promise<import("mongoose").Document<unknown, {}, Aircraft> & Omit<Aircraft & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>, never>>;
    getAircrafts(): Promise<Omit<import("mongoose").Document<unknown, {}, Aircraft> & Omit<Aircraft & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>, never>, never>[]>;
    installEngine(installDataDto: InstallEngineDto): Promise<import("mongoose").Document<unknown, {}, Engine> & Omit<Engine & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>, never>>;
    installApu(installDataDto: InstallApuDto): Promise<import("mongoose").Document<unknown, {}, Apu> & Omit<Apu & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>, never>>;
    removeEngine(removalDataDto: InstallEngineDto): Promise<import("mongoose").Document<unknown, {}, Engine> & Omit<Engine & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>, never>>;
    removeApu(removalDataDto: InstallApuDto): Promise<import("mongoose").Document<unknown, {}, Apu> & Omit<Apu & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>, never>>;
    addLimit(createLimitDto: CreateLimitDto): Promise<import("mongoose").Document<unknown, {}, Aircraft> & Omit<Aircraft & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>, never>>;
    delLimit(deleteLimitDto: DeleteLimitDto): Promise<string>;
    updateLimit(deleteLimitDto: DeleteLimitDto): Promise<import("mongoose").UpdateWriteOpResult>;
    installGear(installDataDto: InstallGearDto): Promise<import("mongoose").Document<unknown, {}, Gear> & Omit<Gear & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>, never>>;
    removeGear(removalDataDto: InstallGearDto): Promise<import("mongoose").Document<unknown, {}, Gear> & Omit<Gear & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>, never>>;
    addEcmData(addEcmDataDto: AddEcmDataDto): Promise<{
        message: string;
    }>;
    getEcmData(getEcmDataDto: GetEcmDataDto): Promise<{
        eng1: Ecm[];
        eng2: Ecm[];
    }>;
    private sortLegs;
}
