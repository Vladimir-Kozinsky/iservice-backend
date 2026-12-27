import { Module } from '@nestjs/common';
import { LegController } from './leg.controller';
import { LegService } from './leg.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Leg, LegSchema } from 'src/schemas/leg/leg.schema';
import { Aircraft, AircraftSchema } from 'src/schemas/aircraft/aircraft.schema';
import { Engine, EngineSchema } from 'src/schemas/engine/engine.schema';
import { Gear, GearSchema } from 'src/schemas/gear/gear.schema';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    MongooseModule.forFeature([{
      name: Leg.name,
      schema: LegSchema
    }]),
    MongooseModule.forFeature([{
      name: Aircraft.name,
      schema: AircraftSchema
    }]),
    MongooseModule.forFeature([{
      name: Engine.name,
      schema: EngineSchema
    }]),
    MongooseModule.forFeature([{
      name: Gear.name,
      schema: GearSchema
    }]),
      ConfigModule,
  ],
  controllers: [LegController],
  providers: [LegService]
})

export class LegModule { }
