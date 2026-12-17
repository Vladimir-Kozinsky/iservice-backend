import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { JwtModule } from '@nestjs/jwt';
import { AircraftService } from './aircraft.service';
import { AircraftController } from './aircraft.controller';
import { Aircraft, AircraftSchema } from 'src/schemas/aircraft/aircraft.schema';
import { Engine, EngineSchema } from 'src/schemas/engine/engine.schema';
import { Apu, ApuSchema } from 'src/schemas/apu/apu.schema';
import { Limit, LimitSchema } from 'src/schemas/aircraft/limit.schema';
import { Gear, GearSchema } from 'src/schemas/gear/gear.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{
      name: Aircraft.name,
      schema: AircraftSchema
    }]),
    MongooseModule.forFeature([{
      name: Engine.name,
      schema: EngineSchema
    }]),
    MongooseModule.forFeature([{
      name: Apu.name,
      schema: ApuSchema
    }]),
    MongooseModule.forFeature([{
      name: Limit.name,
      schema: LimitSchema
    }]),
    MongooseModule.forFeature([{
      name: Gear.name,
      schema: GearSchema
    }]),
  ],
  controllers: [AircraftController],
  providers: [AircraftService],
})
export class AircraftModule { }
