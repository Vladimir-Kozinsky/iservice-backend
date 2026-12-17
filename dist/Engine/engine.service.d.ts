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
import { Model, Types } from 'mongoose';
import { CreateEngineDto } from 'src/dto/engine/create-engine.dto';
import { CreateCfm56LimitDto } from 'src/dto/engine/create-engineLimit.dto';
import { DeleteEngineLLPDto } from 'src/dto/engine/delete-engineLLP.dto';
import { Cfm56Limit } from 'src/schemas/engine/cfm56Limit.schema';
import { Engine } from 'src/schemas/engine/engine.schema';
export declare class EngineService {
    private readonly engineModel;
    private readonly engineLimitModel;
    constructor(engineModel: Model<Engine>, engineLimitModel: Model<Cfm56Limit>);
    add(createEngineDto: CreateEngineDto): Promise<import("mongoose").Document<unknown, {}, Engine> & Omit<Engine & Required<{
        _id: Types.ObjectId;
    }>, never>>;
    getEngines(): Promise<(import("mongoose").Document<unknown, {}, Engine> & Omit<Engine & Required<{
        _id: Types.ObjectId;
    }>, never>)[]>;
    getEngine(getEngineDto: {
        id: Types.ObjectId;
    }): Promise<import("mongoose").Document<unknown, {}, Engine> & Omit<Engine & Required<{
        _id: Types.ObjectId;
    }>, never>>;
    getEngineByMsn(getEngineByMsnDto: {
        msn: string;
    }): Promise<import("mongoose").Document<unknown, {}, Engine> & Omit<Engine & Required<{
        _id: Types.ObjectId;
    }>, never>>;
    addLimit(createEngineLimitDto: CreateCfm56LimitDto): Promise<import("mongoose").Document<unknown, {}, Cfm56Limit> & Omit<Cfm56Limit & Required<{
        _id: Types.ObjectId;
    }>, never>>;
    delLimit(deleteLimitDto: DeleteEngineLLPDto): Promise<string>;
    updateEngineLLP(eng: {
        esn: string;
    }): Promise<(import("mongoose").Document<unknown, {}, Engine> & Omit<Engine & Required<{
        _id: Types.ObjectId;
    }>, never>)[]>;
    private reculcEngineLLP;
}
