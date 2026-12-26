import { Module } from '@nestjs/common';
import { ApuController } from './apu.controller';
import { ApuService } from './apu.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Apu, ApuSchema } from 'src/schemas/apu/apu.schema';
import { Limit, LimitSchema } from 'src/schemas/aircraft/limit.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{
      name: Apu.name,
      schema: ApuSchema
    }]),
    MongooseModule.forFeature([{
      name: Limit.name,
      schema: LimitSchema
    }]),
  ],
  controllers: [ApuController],
  providers: [ApuService]
})
export class ApuModule {}
