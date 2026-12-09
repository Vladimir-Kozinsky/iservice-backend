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
exports.UnitService = void 0;
const axios_1 = require("@nestjs/axios");
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const rxjs_1 = require("rxjs");
const unit_schema_1 = require("../schemas/unit.schema");
let UnitService = class UnitService {
    constructor(httpService, unitModel) {
        this.httpService = httpService;
        this.unitModel = unitModel;
    }
    async createUnit(createUnitDto) {
        const unit = await this.unitModel.findOne({ sn: createUnitDto.sn });
        if (unit && createUnitDto.sn)
            throw new common_1.HttpException('Unit with this sn already exists', common_1.HttpStatus.BAD_REQUEST);
        return await this.unitModel.create(createUnitDto);
    }
    async editUnit(editUnitDto) {
        const unit = await this.unitModel.findOneAndReplace({ _id: editUnitDto._id }, editUnitDto);
        if (!unit)
            throw new common_1.HttpException('Unit with this sn is not exists', common_1.HttpStatus.BAD_REQUEST);
        const updatedUnit = await this.unitModel.findOne({ _id: editUnitDto._id });
        if (!updatedUnit)
            throw new common_1.HttpException('Unit with this id is not exists', common_1.HttpStatus.BAD_REQUEST);
        return updatedUnit;
    }
    async deleteUnit(deleteUnitDto) {
        const unit = await this.unitModel.findOneAndDelete({ _id: deleteUnitDto.id });
        if (!unit)
            throw new common_1.HttpException('Unit with this id is not exists', common_1.HttpStatus.BAD_REQUEST);
        return unit;
    }
    async getUnits(getUnitsDto) {
        const filter = {};
        const conditionFilter = [];
        const locationFilter = [];
        if (getUnitsDto.locationFilter.length) {
            for (let index = 0; index < getUnitsDto.locationFilter.length; index++) {
                const element = getUnitsDto.locationFilter[index];
                if (element === "Unserviceable") {
                    conditionFilter.push(element);
                }
                else {
                    locationFilter.push(element);
                }
            }
            if (conditionFilter.length) {
                filter.condition = conditionFilter;
            }
            if (locationFilter.length) {
                filter.location = locationFilter;
            }
        }
        else {
            filter.location = [];
        }
        if (!getUnitsDto.searchText) {
            const unitsNumber = await this.unitModel.find(filter).count();
            if (!unitsNumber)
                throw new common_1.HttpException('Units not found', common_1.HttpStatus.BAD_REQUEST);
            const numberUnitsToScip = getUnitsDto.page === 1 ? 0 : (getUnitsDto.page - 1) * getUnitsDto.unitsAtPage;
            const units = await this.unitModel
                .find(filter)
                .skip(numberUnitsToScip)
                .limit(getUnitsDto.unitsAtPage);
            if (!units.length)
                throw new common_1.HttpException('Units not found', common_1.HttpStatus.BAD_REQUEST);
            return {
                totalPages: Math.ceil(unitsNumber / getUnitsDto.unitsAtPage),
                currentPage: getUnitsDto.page,
                units: units
            };
        }
        const units = await this.unitModel.find(({
            location: getUnitsDto.locationFilter,
            $or: [
                { pn: { $regex: getUnitsDto.searchText, $options: 'i' } },
                { desc: { $regex: getUnitsDto.searchText, $options: 'i' } }
            ]
        }));
        if (!units.length)
            throw new common_1.HttpException('Units not found', common_1.HttpStatus.BAD_REQUEST);
        return {
            totalPages: Math.ceil(+units.length / getUnitsDto.unitsAtPage),
            currentPage: getUnitsDto.page,
            units: units
        };
    }
    async track() {
        try {
            const { data } = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`${process.env.RADAR24__URL}/api/live/flight-positions/full`, {
                params: {
                    registrations: '7Q-ASC'
                },
                headers: {
                    Authorization: `Bearer ${process.env.RADAR24__TOKEN}`,
                    'Accept': 'application/json',
                    'Accept-Version': 'v1'
                }
            }));
            return data.data;
        }
        catch (error) {
            throw new common_1.HttpException('Ошибка получения данных airlabs', common_1.HttpStatus.BAD_GATEWAY);
        }
    }
    async getPrintUnits(getPrintUnitsDto) {
        if (!getPrintUnitsDto.searchText) {
            const units = await this.unitModel.find({ location: getPrintUnitsDto.locationFilter });
            if (!units.length)
                throw new common_1.HttpException('Units not found', common_1.HttpStatus.BAD_REQUEST);
            return units;
        }
        const units = await this.unitModel.find(({
            location: getPrintUnitsDto.locationFilter,
            $or: [
                { pn: { $regex: getPrintUnitsDto.searchText, $options: 'i' } },
                { desc: { $regex: getPrintUnitsDto.searchText, $options: 'i' } }
            ]
        }));
        if (!units.length)
            throw new common_1.HttpException('Units not found', common_1.HttpStatus.BAD_REQUEST);
        return units;
    }
    async useUnit(useUnitDto) {
        const currentUnit = await this.unitModel.findOne({ _id: useUnitDto._id });
        if (!currentUnit)
            throw new common_1.HttpException('Unit with this id is not exists', common_1.HttpStatus.BAD_REQUEST);
        const unit = await this.unitModel.findOneAndUpdate({ _id: useUnitDto._id }, { quantity: currentUnit.quantity - useUnitDto.quantity });
        if (!unit)
            throw new common_1.HttpException('Unit with this id is not exists', common_1.HttpStatus.BAD_REQUEST);
        unit.usage.push({
            date: useUnitDto.date,
            aircraft: useUnitDto.aircraft,
            wo: useUnitDto.wo,
            quantity: useUnitDto.quantity,
            remark: useUnitDto.remark
        });
        unit.save();
        const updatedUnit = await this.unitModel.findOne({ _id: useUnitDto._id });
        if (!updatedUnit)
            throw new common_1.HttpException('Unit with this id is not exists', common_1.HttpStatus.BAD_REQUEST);
        return updatedUnit;
    }
    async splitUnit(splitUnitDto) {
        const currentUnit = await this.unitModel.findOne({ _id: splitUnitDto._id });
        if (!currentUnit)
            throw new common_1.HttpException('Unit with this id is not exists', common_1.HttpStatus.BAD_REQUEST);
        const unit = await this.unitModel.findOneAndUpdate({ _id: splitUnitDto._id }, { quantity: currentUnit.quantity - splitUnitDto.splitQuantity });
        if (!unit)
            throw new common_1.HttpException('Unit with this id is not exists', common_1.HttpStatus.BAD_REQUEST);
        unit.usage.push({
            date: splitUnitDto.date,
            aircraft: splitUnitDto.splitLocation,
            wo: 'NA',
            quantity: splitUnitDto.quantity,
            remark: 'Split'
        });
        unit.save();
        const updatedUnit = await this.unitModel.findOne({ _id: splitUnitDto._id });
        if (!updatedUnit)
            throw new common_1.HttpException('Unit with this id is not exists', common_1.HttpStatus.BAD_REQUEST);
        const newUnit = await this.unitModel.create({
            ata: updatedUnit.ata,
            pn: updatedUnit.pn,
            sn: updatedUnit.sn,
            type: updatedUnit.type,
            desc: updatedUnit.desc,
            grn: updatedUnit.grn,
            quantity: splitUnitDto.splitQuantity,
            eapack: updatedUnit.eapack,
            location: splitUnitDto.splitLocation,
            rack: splitUnitDto.rack,
            shelf: splitUnitDto.shelf,
            condition: updatedUnit.condition,
            lifelimit: updatedUnit.lifelimit,
            shelflife: updatedUnit.shelflife,
            remarks: splitUnitDto.remarks
        });
        return { updatedUnit: updatedUnit, newUnit: newUnit };
    }
};
UnitService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, mongoose_1.InjectModel)(unit_schema_1.Unit.name)),
    __metadata("design:paramtypes", [axios_1.HttpService,
        mongoose_2.Model])
], UnitService);
exports.UnitService = UnitService;
//# sourceMappingURL=unit.service.js.map