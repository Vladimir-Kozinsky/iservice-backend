import { Module } from '@nestjs/common';
import { UnitService } from './unit.service';
import { UnitController } from './unit.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Unit, UnitSchema } from 'src/schemas/unit.schema';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [
    HttpModule,
    MongooseModule.forFeature([{
      name: Unit.name,
      schema: UnitSchema
    }]),
  ],
  controllers: [UnitController],
  providers: [UnitService]
})
export class UnitModule { }
