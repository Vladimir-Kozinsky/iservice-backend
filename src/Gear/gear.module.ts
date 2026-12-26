import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { GearController } from './gear.controller';
import { GearService } from './gear.service';
import { Gear, GearSchema } from 'src/schemas/gear/gear.schema';
import { GearLimit, GearLimitSchema } from 'src/schemas/gear/gearLimit.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{
      name: Gear.name,
      schema: GearSchema
    }]),
    MongooseModule.forFeature([{
      name: GearLimit.name,
      schema: GearLimitSchema
    }]),
  ],
  controllers: [GearController],
  providers: [GearService]
})
export class GearModule {}

