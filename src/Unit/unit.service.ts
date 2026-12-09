import { HttpService } from '@nestjs/axios';
import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { FilterQuery, Model } from 'mongoose';
import { firstValueFrom } from 'rxjs';
import { ChangeUnitDto } from 'src/dto/unit/change-unit.dto';
import { CreateUnitDto } from 'src/dto/unit/create-unit.dto';
import { GetUnitsDto } from 'src/dto/unit/get-units.dto';
import { GetPrintUnitsDto } from 'src/dto/unit/print-units.dto';
import { SplitUnitDto } from 'src/dto/unit/split-unit.dto';
import { UseUnitDto } from 'src/dto/unit/use-unit.dto';
import { Unit } from 'src/schemas/unit.schema';

@Injectable()
export class UnitService {
    constructor(
        private readonly httpService: HttpService,
        @InjectModel(Unit.name)
        private readonly unitModel: Model<Unit>,

    ) { }
    async createUnit(createUnitDto: CreateUnitDto) {
        const unit = await this.unitModel.findOne({ sn: createUnitDto.sn });
        if (unit && createUnitDto.sn) throw new HttpException('Unit with this sn already exists', HttpStatus.BAD_REQUEST);
        return await this.unitModel.create(createUnitDto);
    }

    async editUnit(editUnitDto: ChangeUnitDto) {
        const unit = await this.unitModel.findOneAndReplace({ _id: editUnitDto._id }, editUnitDto);
        if (!unit) throw new HttpException('Unit with this sn is not exists', HttpStatus.BAD_REQUEST);

        const updatedUnit = await this.unitModel.findOne({ _id: editUnitDto._id });
        if (!updatedUnit) throw new HttpException('Unit with this id is not exists', HttpStatus.BAD_REQUEST);
        return updatedUnit;
    }

    async deleteUnit(deleteUnitDto: { id: string }) {
        const unit = await this.unitModel.findOneAndDelete({ _id: deleteUnitDto.id });
        if (!unit) throw new HttpException('Unit with this id is not exists', HttpStatus.BAD_REQUEST);
        return unit;
    }

    async getUnits(getUnitsDto: GetUnitsDto) {
        const filter: FilterQuery<any> = {};
        const conditionFilter = []
        const locationFilter = []

        if (getUnitsDto.locationFilter.length) {
            for (let index = 0; index < getUnitsDto.locationFilter.length; index++) {
                const element = getUnitsDto.locationFilter[index];
                if (element === "Unserviceable") {
                    conditionFilter.push(element)
                } else {
                    locationFilter.push(element)

                }
            }

            if (conditionFilter.length) {
                filter.condition = conditionFilter
            }

            if (locationFilter.length) {
                filter.location = locationFilter
            }
        } else {
            filter.location = [];

        }




        if (!getUnitsDto.searchText) {
            const unitsNumber = await this.unitModel.find(filter).count();
            if (!unitsNumber) throw new HttpException('Units not found', HttpStatus.BAD_REQUEST);
            const numberUnitsToScip = getUnitsDto.page === 1 ? 0 : (getUnitsDto.page - 1) * getUnitsDto.unitsAtPage;

            const units = await this.unitModel
                .find(filter)
                .skip(numberUnitsToScip)
                .limit(getUnitsDto.unitsAtPage);

            if (!units.length) throw new HttpException('Units not found', HttpStatus.BAD_REQUEST);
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

        if (!units.length) throw new HttpException('Units not found', HttpStatus.BAD_REQUEST);

        return {
            totalPages: Math.ceil(+units.length / getUnitsDto.unitsAtPage),
            currentPage: getUnitsDto.page,
            units: units
        };

















        // const unitsNumber = await this.unitModel.find(filter).count();

        // if (!unitsNumber) throw new HttpException('Units not found', HttpStatus.BAD_REQUEST);
        // const numberUnitsToScip = getUnitsDto.page === 1 ? 0 : (getUnitsDto.page - 1) * getUnitsDto.unitsAtPage;

        // const units = await this.unitModel
        //     .find(filter)
        //     .skip(numberUnitsToScip)
        //     .limit(getUnitsDto.unitsAtPage);


        // if (!units.length) throw new HttpException('Units not found', HttpStatus.BAD_REQUEST);
        // return {
        //     totalPages: Math.ceil(unitsNumber / getUnitsDto.unitsAtPage),
        //     currentPage: getUnitsDto.page,
        //     units: units
        // };

    }


    // async track() {



    //     try {
    //         const { data } = await firstValueFrom(
    //             this.httpService.get(`https://airlabs.co/api/v9/flights?api_key=c5b1110c-18d5-4f10-a3fc-6d4b41d8a706&reg_number=7Q-ASC`));
    //         console.log(data)
    //         return data.response;
    //     } catch (error) {
    //         throw new HttpException('Ошибка получения данных airlabs', HttpStatus.BAD_GATEWAY);
    //     }



    // }

    async track() {
        try {
            const { data }: any = await firstValueFrom(
                this.httpService.get(`${process.env.RADAR24__URL}/api/live/flight-positions/full`,
                    {
                        params: {
                            registrations: '7Q-ASC'
                        },
                        headers: {
                            Authorization: `Bearer ${process.env.RADAR24__TOKEN}`,
                            'Accept': 'application/json',
                            'Accept-Version': 'v1'
                        }
                    }
                ));

           
            return data.data;
        } catch (error) {
            throw new HttpException('Ошибка получения данных airlabs', HttpStatus.BAD_GATEWAY);
        }
    }


    async getPrintUnits(getPrintUnitsDto: GetPrintUnitsDto) {

        if (!getPrintUnitsDto.searchText) {
            const units = await this.unitModel.find({ location: getPrintUnitsDto.locationFilter })
            if (!units.length) throw new HttpException('Units not found', HttpStatus.BAD_REQUEST);
            return units;
        }

        const units = await this.unitModel.find(({
            location: getPrintUnitsDto.locationFilter,
            $or: [
                { pn: { $regex: getPrintUnitsDto.searchText, $options: 'i' } },
                { desc: { $regex: getPrintUnitsDto.searchText, $options: 'i' } }
            ]
        }));

        if (!units.length) throw new HttpException('Units not found', HttpStatus.BAD_REQUEST);

        return units;
    }

    async useUnit(useUnitDto: UseUnitDto) {
        const currentUnit = await this.unitModel.findOne({ _id: useUnitDto._id });
        if (!currentUnit) throw new HttpException('Unit with this id is not exists', HttpStatus.BAD_REQUEST);


        const unit = await this.unitModel.findOneAndUpdate({ _id: useUnitDto._id }, { quantity: currentUnit.quantity - useUnitDto.quantity });
        if (!unit) throw new HttpException('Unit with this id is not exists', HttpStatus.BAD_REQUEST);
        unit.usage.push({
            date: useUnitDto.date,
            aircraft: useUnitDto.aircraft,
            wo: useUnitDto.wo,
            quantity: useUnitDto.quantity,
            remark: useUnitDto.remark
        });

        unit.save();

        const updatedUnit = await this.unitModel.findOne({ _id: useUnitDto._id });
        if (!updatedUnit) throw new HttpException('Unit with this id is not exists', HttpStatus.BAD_REQUEST);
        return updatedUnit;
    }

    async splitUnit(splitUnitDto: SplitUnitDto) {
        const currentUnit = await this.unitModel.findOne({ _id: splitUnitDto._id });
        if (!currentUnit) throw new HttpException('Unit with this id is not exists', HttpStatus.BAD_REQUEST);

        const unit = await this.unitModel.findOneAndUpdate({ _id: splitUnitDto._id },
            { quantity: currentUnit.quantity - splitUnitDto.splitQuantity });
        if (!unit) throw new HttpException('Unit with this id is not exists', HttpStatus.BAD_REQUEST);
        unit.usage.push({
            date: splitUnitDto.date,
            aircraft: splitUnitDto.splitLocation,
            wo: 'NA',
            quantity: splitUnitDto.quantity,
            remark: 'Split'
        });

        unit.save();

        const updatedUnit = await this.unitModel.findOne({ _id: splitUnitDto._id });
        if (!updatedUnit) throw new HttpException('Unit with this id is not exists', HttpStatus.BAD_REQUEST);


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
}
