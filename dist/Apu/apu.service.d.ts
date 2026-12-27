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
import { CreateApuDto } from 'src/dto/apu/create-apu.dto';
import { CreateLimitDto } from 'src/dto/create-limit.dto';
import { DeleteLimitDto } from 'src/dto/delete-limit.dto';
import { Limit } from 'src/schemas/aircraft/limit.schema';
import { Apu } from 'src/schemas/apu/apu.schema';
export declare class ApuService {
    private readonly apuModel;
    private readonly limitModel;
    constructor(apuModel: Model<Apu>, limitModel: Model<Limit>);
    add(createApuDto: CreateApuDto): Promise<import("mongoose").Document<unknown, {}, Apu> & Apu & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>>;
    getApus(): Promise<(import("mongoose").Document<unknown, {}, Apu> & Apu & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>)[]>;
    addLimit(createLimitDto: CreateLimitDto): Promise<import("mongoose").Document<unknown, {}, Limit> & Limit & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>>;
    delLimit(deleteLimitDto: DeleteLimitDto): Promise<string>;
}
