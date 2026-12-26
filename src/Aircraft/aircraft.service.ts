import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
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

@Injectable()
export class AircraftService {
    constructor(
        @InjectModel(Aircraft.name)
        private readonly aircraftModel: Model<Aircraft>,
        @InjectModel(Engine.name)
        private readonly engineModel: Model<Engine>,
        @InjectModel(Apu.name)
        private readonly apuModel: Model<Apu>,
        @InjectModel(Limit.name)
        private readonly limitModel: Model<Limit>,
        @InjectModel(Gear.name)
        private readonly gearModel: Model<Gear>,
    ) { }

    async add(createAircraftDto: CreateAircraftDto) {
        const aircraft = await this.aircraftModel.findOne({ msn: createAircraftDto.msn });
        if (aircraft) throw new HttpException('Aircraft with this msn already exists', HttpStatus.BAD_REQUEST);
        return await this.aircraftModel.create(createAircraftDto);
    }

    async getAircrafts() {
        const aircrafts = await this.aircraftModel.find()
            .populate('apu');//.populate('limits');//.populate('lgs');
        if (!aircrafts.length) throw new HttpException('Aircrafts not found', HttpStatus.BAD_REQUEST);
        return aircrafts;
    }

    async installEngine(installDataDto: InstallEngineDto) {
        const engine = await this.engineModel.findOne({ msn: installDataDto.engine });
        if (!engine) throw new HttpException('Engine not found', HttpStatus.BAD_REQUEST);
        const aircraft = await this.aircraftModel.findOne({ msn: installDataDto.aircraft });
        if (!aircraft) throw new HttpException('Aircraft not found', HttpStatus.BAD_REQUEST);


        const installedEngine = aircraft.engines.find((engine: Engine) => engine.msn === installDataDto.engine);
        if (installedEngine) throw new HttpException('Engine has already installed', HttpStatus.BAD_REQUEST);

        const isEmptyEnginePos = aircraft.engines.find((engine: Engine) => engine.position === installDataDto.position);
        if (isEmptyEnginePos) throw new HttpException(`Engine has already installed on ${installDataDto.position} position`, HttpStatus.BAD_REQUEST);

        engine.engineHistory.push(installDataDto);
        engine.position = installDataDto.position;
        await engine.save();

        aircraft.engines.push(engine);
        await aircraft.save();

        return engine;
    }

    async installApu(installDataDto: InstallApuDto) {
        const apu = await this.apuModel.findOne({ msn: installDataDto.apu });
        if (!apu) throw new HttpException('Apu not found', HttpStatus.BAD_REQUEST);
        const aircraft = await this.aircraftModel.findOne({ msn: installDataDto.aircraft });
        if (!aircraft) throw new HttpException('Aircraft not found', HttpStatus.BAD_REQUEST);

        const installedApu = aircraft.apu;
        if (installedApu) throw new HttpException('Apu has already installed', HttpStatus.BAD_REQUEST);
        aircraft.apu = apu;
        await aircraft.save();

        apu.apuHistory.push(installDataDto);
        await apu.save();

        return apu;
    }

    async removeEngine(removalDataDto: InstallEngineDto) {

        const engine = await this.engineModel.findOne({ _id: removalDataDto.engine });
        if (!engine) throw new HttpException('Engine not found', HttpStatus.BAD_REQUEST);

        const aircraft = await this.aircraftModel.findOne({ msn: removalDataDto.aircraft });
        if (!aircraft) throw new HttpException('Aircraft not found', HttpStatus.BAD_REQUEST);

        const index = aircraft.engines.findIndex((engine: Engine) => engine._id.toString() === removalDataDto.engine)
        if (index < 0) throw new HttpException('Engine has already removed', HttpStatus.BAD_REQUEST);
        aircraft.engines.splice(index, 1);
        await aircraft.save();

        const removalData = Object.assign(removalDataDto, { engine: engine.msn });
        engine.engineHistory.push(removalData);
        engine.position = 0;
        await engine.save();

        return engine;
    }

    async removeApu(removalDataDto: InstallApuDto) {

        const apu = await this.apuModel.findOne({ msn: removalDataDto.apu });
        if (!apu) throw new HttpException('Engine not found', HttpStatus.BAD_REQUEST);

        const aircraft = await this.aircraftModel.findOne({ msn: removalDataDto.aircraft });
        if (!aircraft) throw new HttpException('Aircraft not found', HttpStatus.BAD_REQUEST);

        apu.apuHistory.push(removalDataDto);
        await apu.save();


        aircraft.apu = null;
        await aircraft.save();

        return apu;
    }

    async addLimit(createLimitDto: CreateLimitDto) {
        const limit = await this.limitModel.create(createLimitDto);
        const aircraft = await this.aircraftModel.findOne({ msn: createLimitDto.msn })
            .populate('apu');
        if (!aircraft) throw new HttpException('Aircraft not found', HttpStatus.BAD_REQUEST);
        aircraft.limits.push(limit);
        await aircraft.save();

        await this.limitModel.findByIdAndRemove(limit._id);
        return aircraft;
    }

    async delLimit(deleteLimitDto: DeleteLimitDto) {
        const aircraft = await this.aircraftModel.findOne({ msn: deleteLimitDto.msn });
        if (!aircraft) throw new HttpException('Aircraft not found', HttpStatus.BAD_REQUEST);

        const index = aircraft.limits.findIndex((limit: Limit) => limit._id.toString() == deleteLimitDto.limitId)
        if (index < 0) throw new HttpException('Limit has already deleted', HttpStatus.BAD_REQUEST);

        aircraft.limits.splice(index, 1);
        await aircraft.save()

        return deleteLimitDto.limitId;
    }

    async updateLimit(deleteLimitDto: DeleteLimitDto) {
        const limit = await this.limitModel.updateOne({ _id: deleteLimitDto.limitId }, { dependence: "fc" });
        if (!limit) throw new HttpException('Limit not found', HttpStatus.BAD_REQUEST);

        const aircraft = await this.aircraftModel.findOne({ msn: deleteLimitDto.msn }).populate('limits');

        return limit
    }

    async installGear(installDataDto: InstallGearDto) {
        const gear = await this.gearModel.findOne({ sn: installDataDto.gear });
        if (!gear) throw new HttpException('Gear is not found', HttpStatus.BAD_REQUEST);
        const aircraft = await this.aircraftModel.findOne({ msn: installDataDto.aircraft });
        if (!aircraft) throw new HttpException('Aircraft not found', HttpStatus.BAD_REQUEST);


        const installedGear = aircraft.lgs.find((gear: Gear) => gear.sn === installDataDto.gear);
        if (installedGear) throw new HttpException('Gear has already installed', HttpStatus.BAD_REQUEST);

        const isEmptyGearPos = aircraft.lgs.find((gear: Gear) => gear.pos === installDataDto.position);
        if (isEmptyGearPos) throw new HttpException(`Gear has already installed on ${installDataDto.position} position`, HttpStatus.BAD_REQUEST);

        gear.gearHistory.push(installDataDto);
        gear.pos = installDataDto.position;
        await gear.save();

        aircraft.lgs.push(gear);
        await aircraft.save();

        return gear;
    }

    async removeGear(removalDataDto: InstallGearDto) {

        const gear = await this.gearModel.findOne({ sn: removalDataDto.gear });
        if (!gear) throw new HttpException('Gear not found', HttpStatus.BAD_REQUEST);

        const aircraft = await this.aircraftModel.findOne({ msn: removalDataDto.aircraft });
        if (!aircraft) throw new HttpException('Aircraft not found', HttpStatus.BAD_REQUEST);

        gear.gearHistory.push(removalDataDto);
        await gear.save();

        const index = aircraft.lgs.findIndex((g: Gear) => g._id.toString() === gear._id.toString())

        if (index < 0) throw new HttpException('Gear has already removed', HttpStatus.BAD_REQUEST);
        aircraft.lgs.splice(index, 1);
        await aircraft.save();

        return gear;
    }

    async addEcmData(addEcmDataDto: AddEcmDataDto) {


        const parseRecord = (line: string) => {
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
                eng1: {
                    ...common,
                    ENGINE_BLEED_VALVE: +arr[3],
                    FAN_SPEED: +arr[12],
                    EXHAUST_GAS_TEMP: +arr[13],
                    CORE_SPEED: +arr[14],
                    FUEL_FLOW: +arr[15],
                    OIL_PRESSURE: +arr[16],
                    OIL_TEMPERATURE: +arr[17],
                    FAN_VIB_FRONT: +arr[18],
                    FAN_VIB_REAR: +arr[19],
                    CORE_VIB_FRONT: +arr[20],
                    CORE_VIB_REAR: +arr[21],
                    THROTTLE_LEVER_ANGLE: +arr[22],
                },

                eng2: {
                    ...common,
                    ENGINE_BLEED_VALVE: +arr[4],
                    FAN_SPEED: +arr[23],
                    EXHAUST_GAS_TEMP: +arr[24],
                    CORE_SPEED: +arr[25],
                    FUEL_FLOW: +arr[26],
                    OIL_PRESSURE: +arr[27],
                    OIL_TEMPERATURE: +arr[28],
                    FAN_VIB_FRONT: +arr[29],
                    FAN_VIB_REAR: +arr[30],
                    CORE_VIB_FRONT: +arr[31],
                    CORE_VIB_REAR: +arr[32],
                    THROTTLE_LEVER_ANGLE: +arr[33],
                },
            };
        };

        const engCruiseData = parseRecord(addEcmDataDto.cruise)
        const engTakeoffData = parseRecord(addEcmDataDto.takeoff)

        const exists = await this.engineModel.exists({
            _id: addEcmDataDto.engines[0],
            "ecm.DATE": engCruiseData.eng1.DATE
        });

        if (exists) throw new HttpException('This flight is already adedd', HttpStatus.BAD_REQUEST);

        const exists2 = await this.engineModel.exists({
            _id: addEcmDataDto.engines[1],
            "ecm.DATE": engCruiseData.eng2.DATE
        });

        if (exists2) throw new HttpException('This flight is already added', HttpStatus.BAD_REQUEST);

        const engine1 = await this.engineModel.findOne({ _id: addEcmDataDto.engines[0] });
        if (!engine1) throw new HttpException('Engine 1 not found', HttpStatus.BAD_REQUEST);

        const engine2 = await this.engineModel.findOne({ _id: addEcmDataDto.engines[1] });
        if (!engine2) throw new HttpException('Engine 2 not found', HttpStatus.BAD_REQUEST);







        if (engine1.position === 1) {

            engine1.ecm.push(engCruiseData.eng1);
            engine1.ecm.push(engTakeoffData.eng1);

            await engine1.save();

        } else {
            engine1.ecm.push(engCruiseData.eng2);
            engine1.ecm.push(engTakeoffData.eng2);
            await engine1.save();

        }

        if (engine2.position === 2) {

            engine2.ecm.push(engCruiseData.eng2);
            engine2.ecm.push(engTakeoffData.eng2);

            await engine2.save();

        } else {
            engine2.ecm.push(engCruiseData.eng1);
            engine2.ecm.push(engTakeoffData.eng1);
            await engine2.save();

        }


        return { message: 'ECM Data added' }

    }

    async getEcmData(getEcmDataDto: GetEcmDataDto) {
        const eng1 = await this.engineModel.findOne({ _id: getEcmDataDto.engines[0] });
        if (!eng1) throw new HttpException('Engine 1 not found', HttpStatus.BAD_REQUEST);
        const eng2 = await this.engineModel.findOne({ _id: getEcmDataDto.engines[1] });
        if (!eng2) throw new HttpException('Engine 2 not found', HttpStatus.BAD_REQUEST);

        let engine1 = eng1;
        let engine2 = eng2;

        if (eng1.position === 1) {
            engine1 = eng1;
        } else {
            engine2 = eng1;
        }

        if (eng2.position === 2) {
            engine2 = eng2;
        } else {
            engine1 = eng2;
        }



        const ecm1 = engine1.ecm
        if (!ecm1.length) throw new HttpException('ECM Data ENG1 not found', HttpStatus.BAD_REQUEST);
        const ecm2 = engine2.ecm
        if (!ecm2.length) throw new HttpException('ECM Data ENG2 not found', HttpStatus.BAD_REQUEST);

        if (!getEcmDataDto.from || !getEcmDataDto.to) {

            const filteredEcm1 = ecm1.filter((leg: Ecm) => {
                const from = new Date();
                from.setDate(from.getDate() - getEcmDataDto.range);
                const to = new Date();
                const legDate = new Date(leg.DATE)


                return (legDate > from || legDate.getTime() === from.getTime())
                    && (legDate < to || legDate.getTime() === to.getTime())
            })

            const filteredEcm2 = ecm2.filter((leg: Ecm) => {
                const from = new Date();
                from.setDate(from.getDate() - getEcmDataDto.range);
                const to = new Date();
                const legDate = new Date(leg.DATE)
                return (legDate > from || legDate.getTime() === from.getTime())
                    && (legDate < to || legDate.getTime() === to.getTime())
            })

            const sortedEcm1 = this.sortLegs(filteredEcm1);
            const sortedEcm2 = this.sortLegs(filteredEcm2);

            return {
                eng1: sortedEcm1,
                eng2: sortedEcm2
            }
        }

        const filteredEcm1 = ecm1.filter((leg: Ecm) => {
            const from = new Date(getEcmDataDto.from);
            const to = new Date(getEcmDataDto.to);
            const legDate = new Date(leg.DATE)
            return (legDate > from || legDate.getTime() === from.getTime())
                && (legDate < to || legDate.getTime() === to.getTime())
        })

        const filteredEcm2 = ecm2.filter((leg: Ecm) => {
            const from = new Date(getEcmDataDto.from);
            const to = new Date(getEcmDataDto.to);
            const legDate = new Date(leg.DATE)
            return (legDate > from || legDate.getTime() === from.getTime())
                && (legDate < to || legDate.getTime() === to.getTime())
        })

        const sortedEcm1 = this.sortLegs(filteredEcm1);
        const sortedEcm2 = this.sortLegs(filteredEcm2);


        return {
            eng1: sortedEcm1,
            eng2: sortedEcm2
        }

    }


    private sortLegs(legs: Ecm[]) {
        return legs.sort((a: Ecm, b: Ecm) => {
            const aLegDate = new Date(`${a.DATE}`);
            const bLegDate = new Date(`${b.DATE}`);
            if (aLegDate.getTime() < bLegDate.getTime()) return -1;
            if (aLegDate.getTime() > bLegDate.getTime()) return 1;
            return 0;
        })
    }

}

