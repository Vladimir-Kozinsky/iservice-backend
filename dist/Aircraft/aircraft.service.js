"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AircraftService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const aircraft_schema_1 = require("../schemas/aircraft/aircraft.schema");
const limit_schema_1 = require("../schemas/aircraft/limit.schema");
const apu_schema_1 = require("../schemas/apu/apu.schema");
const engine_schema_1 = require("../schemas/engine/engine.schema");
const gear_schema_1 = require("../schemas/gear/gear.schema");
let AircraftService = class AircraftService {
    constructor(aircraftModel, engineModel, apuModel, limitModel, gearModel) {
        this.aircraftModel = aircraftModel;
        this.engineModel = engineModel;
        this.apuModel = apuModel;
        this.limitModel = limitModel;
        this.gearModel = gearModel;
    }
    async add(createAircraftDto) {
        const aircraft = await this.aircraftModel.findOne({ msn: createAircraftDto.msn });
        if (aircraft)
            throw new common_1.HttpException('Aircraft with this msn already exists', common_1.HttpStatus.BAD_REQUEST);
        return await this.aircraftModel.create(createAircraftDto);
    }
    async getAircrafts() {
        const aircrafts = await this.aircraftModel.find()
            .populate('apu');
        if (!aircrafts.length)
            throw new common_1.HttpException('Aircrafts not found', common_1.HttpStatus.BAD_REQUEST);
        return aircrafts;
    }
    async installEngine(installDataDto) {
        const engine = await this.engineModel.findOne({ msn: installDataDto.engine });
        if (!engine)
            throw new common_1.HttpException('Engine not found', common_1.HttpStatus.BAD_REQUEST);
        const aircraft = await this.aircraftModel.findOne({ msn: installDataDto.aircraft });
        if (!aircraft)
            throw new common_1.HttpException('Aircraft not found', common_1.HttpStatus.BAD_REQUEST);
        const installedEngine = aircraft.engines.find((engine) => engine.msn === installDataDto.engine);
        if (installedEngine)
            throw new common_1.HttpException('Engine has already installed', common_1.HttpStatus.BAD_REQUEST);
        const isEmptyEnginePos = aircraft.engines.find((engine) => engine.position === installDataDto.position);
        if (isEmptyEnginePos)
            throw new common_1.HttpException(`Engine has already installed on ${installDataDto.position} position`, common_1.HttpStatus.BAD_REQUEST);
        engine.engineHistory.push(installDataDto);
        engine.position = installDataDto.position;
        await engine.save();
        aircraft.engines.push(engine);
        await aircraft.save();
        return engine;
    }
    async removeEngine(removalDataDto) {
        const engine = await this.engineModel.findOne({ _id: removalDataDto.engine });
        if (!engine)
            throw new common_1.HttpException('Engine not found', common_1.HttpStatus.BAD_REQUEST);
        const aircraft = await this.aircraftModel.findOne({ msn: removalDataDto.aircraft });
        if (!aircraft)
            throw new common_1.HttpException('Aircraft not found', common_1.HttpStatus.BAD_REQUEST);
        const index = aircraft.engines.findIndex((engine) => engine._id.toString() === removalDataDto.engine);
        if (index < 0)
            throw new common_1.HttpException('Engine has already removed', common_1.HttpStatus.BAD_REQUEST);
        aircraft.engines.splice(index, 1);
        await aircraft.save();
        const removalData = Object.assign(removalDataDto, { engine: engine.msn });
        engine.engineHistory.push(removalData);
        engine.position = 0;
        await engine.save();
        return engine;
    }
};
AircraftService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(aircraft_schema_1.Aircraft.name)),
    __param(1, (0, mongoose_1.InjectModel)(engine_schema_1.Engine.name)),
    __param(2, (0, mongoose_1.InjectModel)(apu_schema_1.Apu.name)),
    __param(3, (0, mongoose_1.InjectModel)(limit_schema_1.Limit.name)),
    __param(4, (0, mongoose_1.InjectModel)(gear_schema_1.Gear.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model])
], AircraftService);
exports.AircraftService = AircraftService;
//# sourceMappingURL=aircraft.service.js.map