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
    async installApu(installDataDto) {
        const apu = await this.apuModel.findOne({ msn: installDataDto.apu });
        if (!apu)
            throw new common_1.HttpException('Apu not found', common_1.HttpStatus.BAD_REQUEST);
        const aircraft = await this.aircraftModel.findOne({ msn: installDataDto.aircraft });
        if (!aircraft)
            throw new common_1.HttpException('Aircraft not found', common_1.HttpStatus.BAD_REQUEST);
        const installedApu = aircraft.apu;
        if (installedApu)
            throw new common_1.HttpException('Apu has already installed', common_1.HttpStatus.BAD_REQUEST);
        aircraft.apu = apu;
        await aircraft.save();
        apu.apuHistory.push(installDataDto);
        await apu.save();
        return apu;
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
    async removeApu(removalDataDto) {
        const apu = await this.apuModel.findOne({ msn: removalDataDto.apu });
        if (!apu)
            throw new common_1.HttpException('Engine not found', common_1.HttpStatus.BAD_REQUEST);
        const aircraft = await this.aircraftModel.findOne({ msn: removalDataDto.aircraft });
        if (!aircraft)
            throw new common_1.HttpException('Aircraft not found', common_1.HttpStatus.BAD_REQUEST);
        apu.apuHistory.push(removalDataDto);
        await apu.save();
        aircraft.apu = null;
        await aircraft.save();
        return apu;
    }
    async addLimit(createLimitDto) {
        const limit = await this.limitModel.create(createLimitDto);
        const aircraft = await this.aircraftModel.findOne({ msn: createLimitDto.msn })
            .populate('apu');
        if (!aircraft)
            throw new common_1.HttpException('Aircraft not found', common_1.HttpStatus.BAD_REQUEST);
        aircraft.limits.push(limit);
        await aircraft.save();
        await this.limitModel.findByIdAndRemove(limit._id);
        return aircraft;
    }
    async delLimit(deleteLimitDto) {
        const aircraft = await this.aircraftModel.findOne({ msn: deleteLimitDto.msn });
        if (!aircraft)
            throw new common_1.HttpException('Aircraft not found', common_1.HttpStatus.BAD_REQUEST);
        const index = aircraft.limits.findIndex((limit) => limit._id.toString() == deleteLimitDto.limitId);
        if (index < 0)
            throw new common_1.HttpException('Limit has already deleted', common_1.HttpStatus.BAD_REQUEST);
        aircraft.limits.splice(index, 1);
        await aircraft.save();
        return deleteLimitDto.limitId;
    }
    async updateLimit(deleteLimitDto) {
        const limit = await this.limitModel.updateOne({ _id: deleteLimitDto.limitId }, { dependence: "fc" });
        if (!limit)
            throw new common_1.HttpException('Limit not found', common_1.HttpStatus.BAD_REQUEST);
        const aircraft = await this.aircraftModel.findOne({ msn: deleteLimitDto.msn }).populate('limits');
        return limit;
    }
    async installGear(installDataDto) {
        const gear = await this.gearModel.findOne({ sn: installDataDto.gear });
        if (!gear)
            throw new common_1.HttpException('Gear is not found', common_1.HttpStatus.BAD_REQUEST);
        const aircraft = await this.aircraftModel.findOne({ msn: installDataDto.aircraft });
        if (!aircraft)
            throw new common_1.HttpException('Aircraft not found', common_1.HttpStatus.BAD_REQUEST);
        const installedGear = aircraft.lgs.find((gear) => gear.sn === installDataDto.gear);
        if (installedGear)
            throw new common_1.HttpException('Gear has already installed', common_1.HttpStatus.BAD_REQUEST);
        const isEmptyGearPos = aircraft.lgs.find((gear) => gear.pos === installDataDto.position);
        if (isEmptyGearPos)
            throw new common_1.HttpException(`Gear has already installed on ${installDataDto.position} position`, common_1.HttpStatus.BAD_REQUEST);
        gear.gearHistory.push(installDataDto);
        gear.pos = installDataDto.position;
        await gear.save();
        aircraft.lgs.push(gear);
        await aircraft.save();
        return gear;
    }
    async removeGear(removalDataDto) {
        const gear = await this.gearModel.findOne({ sn: removalDataDto.gear });
        if (!gear)
            throw new common_1.HttpException('Gear not found', common_1.HttpStatus.BAD_REQUEST);
        const aircraft = await this.aircraftModel.findOne({ msn: removalDataDto.aircraft });
        if (!aircraft)
            throw new common_1.HttpException('Aircraft not found', common_1.HttpStatus.BAD_REQUEST);
        gear.gearHistory.push(removalDataDto);
        await gear.save();
        const index = aircraft.lgs.findIndex((g) => g._id.toString() === gear._id.toString());
        if (index < 0)
            throw new common_1.HttpException('Gear has already removed', common_1.HttpStatus.BAD_REQUEST);
        aircraft.lgs.splice(index, 1);
        await aircraft.save();
        return gear;
    }
    async addEcmData(addEcmDataDto) {
        const parseRecord = (line) => {
            const arr = line.split("#");
            const common = {
                aircraft: arr[0],
                FPHASE: arr[1],
                DATE: arr[2],
                ISOLATION_VALVE: +arr[5],
                ECS_PACK_VALVE_1: +arr[6],
                ECS_PACK_VALVE_2: +arr[7],
                ALTITUDE: +arr[8],
                TOTAL_AIR_TEMPERATURE: +arr[9],
                COMPUTED_AIR_SPEED: +arr[10],
                MACH: +arr[11],
            };
            return {
                eng1: Object.assign(Object.assign({}, common), { ENGINE_BLEED_VALVE: +arr[3], FAN_SPEED: +arr[12], EXHAUST_GAS_TEMP: +arr[13], CORE_SPEED: +arr[14], FUEL_FLOW: +arr[15], OIL_PRESSURE: +arr[16], OIL_TEMPERATURE: +arr[17], FAN_VIB_FRONT: +arr[18], FAN_VIB_REAR: +arr[19], CORE_VIB_FRONT: +arr[20], CORE_VIB_REAR: +arr[21], THROTTLE_LEVER_ANGLE: +arr[22] }),
                eng2: Object.assign(Object.assign({}, common), { ENGINE_BLEED_VALVE: +arr[4], FAN_SPEED: +arr[23], EXHAUST_GAS_TEMP: +arr[24], CORE_SPEED: +arr[25], FUEL_FLOW: +arr[26], OIL_PRESSURE: +arr[27], OIL_TEMPERATURE: +arr[28], FAN_VIB_FRONT: +arr[29], FAN_VIB_REAR: +arr[30], CORE_VIB_FRONT: +arr[31], CORE_VIB_REAR: +arr[32], THROTTLE_LEVER_ANGLE: +arr[33] }),
            };
        };
        const engCruiseData = parseRecord(addEcmDataDto.cruise);
        const engTakeoffData = parseRecord(addEcmDataDto.takeoff);
        const exists = await this.engineModel.exists({
            _id: addEcmDataDto.engines[0],
            "ecm.DATE": engCruiseData.eng1.DATE
        });
        if (exists)
            throw new common_1.HttpException('This flight is already adedd', common_1.HttpStatus.BAD_REQUEST);
        const exists2 = await this.engineModel.exists({
            _id: addEcmDataDto.engines[1],
            "ecm.DATE": engCruiseData.eng2.DATE
        });
        if (exists2)
            throw new common_1.HttpException('This flight is already added', common_1.HttpStatus.BAD_REQUEST);
        const engine1 = await this.engineModel.findOne({ _id: addEcmDataDto.engines[0] });
        if (!engine1)
            throw new common_1.HttpException('Engine 1 not found', common_1.HttpStatus.BAD_REQUEST);
        const engine2 = await this.engineModel.findOne({ _id: addEcmDataDto.engines[1] });
        if (!engine2)
            throw new common_1.HttpException('Engine 2 not found', common_1.HttpStatus.BAD_REQUEST);
        if (engine1.position === 1) {
            engine1.ecm.push(engCruiseData.eng1);
            engine1.ecm.push(engTakeoffData.eng1);
            await engine1.save();
        }
        else {
            engine1.ecm.push(engCruiseData.eng2);
            engine1.ecm.push(engTakeoffData.eng2);
            await engine1.save();
        }
        if (engine2.position === 2) {
            engine2.ecm.push(engCruiseData.eng2);
            engine2.ecm.push(engTakeoffData.eng2);
            await engine2.save();
        }
        else {
            engine2.ecm.push(engCruiseData.eng1);
            engine2.ecm.push(engTakeoffData.eng1);
            await engine2.save();
        }
        return { message: 'ECM Data added' };
    }
    async getEcmData(getEcmDataDto) {
        const eng1 = await this.engineModel.findOne({ _id: getEcmDataDto.engines[0] });
        if (!eng1)
            throw new common_1.HttpException('Engine 1 not found', common_1.HttpStatus.BAD_REQUEST);
        const eng2 = await this.engineModel.findOne({ _id: getEcmDataDto.engines[1] });
        if (!eng2)
            throw new common_1.HttpException('Engine 2 not found', common_1.HttpStatus.BAD_REQUEST);
        let engine1 = eng1;
        let engine2 = eng2;
        if (eng1.position === 1) {
            engine1 = eng1;
        }
        else {
            engine2 = eng1;
        }
        if (eng2.position === 2) {
            engine2 = eng2;
        }
        else {
            engine1 = eng2;
        }
        const ecm1 = engine1.ecm;
        if (!ecm1.length)
            throw new common_1.HttpException('ECM Data ENG1 not found', common_1.HttpStatus.BAD_REQUEST);
        const ecm2 = engine2.ecm;
        if (!ecm2.length)
            throw new common_1.HttpException('ECM Data ENG2 not found', common_1.HttpStatus.BAD_REQUEST);
        if (!getEcmDataDto.from || !getEcmDataDto.to) {
            const filteredEcm1 = ecm1.filter((leg) => {
                const from = new Date();
                from.setDate(from.getDate() - getEcmDataDto.range);
                const to = new Date();
                const legDate = new Date(leg.DATE);
                return (legDate > from || legDate.getTime() === from.getTime())
                    && (legDate < to || legDate.getTime() === to.getTime());
            });
            const filteredEcm2 = ecm2.filter((leg) => {
                const from = new Date();
                from.setDate(from.getDate() - getEcmDataDto.range);
                const to = new Date();
                const legDate = new Date(leg.DATE);
                return (legDate > from || legDate.getTime() === from.getTime())
                    && (legDate < to || legDate.getTime() === to.getTime());
            });
            const sortedEcm1 = this.sortLegs(filteredEcm1);
            const sortedEcm2 = this.sortLegs(filteredEcm2);
            return {
                eng1: sortedEcm1,
                eng2: sortedEcm2
            };
        }
        const filteredEcm1 = ecm1.filter((leg) => {
            const from = new Date(getEcmDataDto.from);
            const to = new Date(getEcmDataDto.to);
            const legDate = new Date(leg.DATE);
            return (legDate > from || legDate.getTime() === from.getTime())
                && (legDate < to || legDate.getTime() === to.getTime());
        });
        const filteredEcm2 = ecm2.filter((leg) => {
            const from = new Date(getEcmDataDto.from);
            const to = new Date(getEcmDataDto.to);
            const legDate = new Date(leg.DATE);
            return (legDate > from || legDate.getTime() === from.getTime())
                && (legDate < to || legDate.getTime() === to.getTime());
        });
        const sortedEcm1 = this.sortLegs(filteredEcm1);
        const sortedEcm2 = this.sortLegs(filteredEcm2);
        return {
            eng1: sortedEcm1,
            eng2: sortedEcm2
        };
    }
    sortLegs(legs) {
        return legs.sort((a, b) => {
            const aLegDate = new Date(`${a.DATE}`);
            const bLegDate = new Date(`${b.DATE}`);
            if (aLegDate.getTime() < bLegDate.getTime())
                return -1;
            if (aLegDate.getTime() > bLegDate.getTime())
                return 1;
            return 0;
        });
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