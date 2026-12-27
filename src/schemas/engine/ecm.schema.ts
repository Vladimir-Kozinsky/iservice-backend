import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import { HydratedDocument, Types } from 'mongoose';

export type EcmDocument = HydratedDocument<Ecm>;

@Schema()
export class Ecm {

    _id?: Types.ObjectId;

    @ApiProperty({ example: '25891', description: 'Aircraft MSN' })
    @Prop({ required: true })
    aircraft: string;


    @ApiProperty({ example: '2024-01-30', description: 'Flight phase' })
    @Prop({ required: true })
    FPHASE: string;

    @ApiProperty({ example: '2024-01-30', description: 'Date' })
    @Prop({ required: true })
    DATE: string;

    @ApiProperty({ example: 1, description: 'ENGINE_BLEED_VALVE_1' })
    @Prop({ required: true })
    ENGINE_BLEED_VALVE: number;

    @ApiProperty({ example: 0, description: 'ISOLATION_VALVE_LEFT' })
    @Prop({ required: true })
    ISOLATION_VALVE: number;

    @ApiProperty({ example: 0, description: 'ECS_PACK_VALVE_1' })
    @Prop({ required: true })
    ECS_PACK_VALVE_1: number;

    @ApiProperty({ example: 0, description: 'ECS_PACK_VALVE_2' })
    @Prop({ required: true })
    ECS_PACK_VALVE_2: number;

    @ApiProperty({ example: 33000, description: 'ALTITUDE' })
    @Prop({ required: true })
    ALTITUDE: number;

    @ApiProperty({ example: 17, description: 'TOTAL_AIR_TEMPERATURE' })
    @Prop({ required: true })
    TOTAL_AIR_TEMPERATURE: number;

    @ApiProperty({ example: 0, description: 'COMPUTED_AIR_SPEED' })
    @Prop({ required: true })
    COMPUTED_AIR_SPEED: number;

    @ApiProperty({ example: 0.3, description: 'MACH' })
    @Prop({ required: true })
    MACH: number;

    @ApiProperty({ example: 0, description: 'FAN_SPEED_1' })
    @Prop({ required: true })
    FAN_SPEED: number;

    @ApiProperty({ example: 0, description: 'EXHAUST_GAS_TEMP_1' })
    @Prop({ required: true })
    EXHAUST_GAS_TEMP: number;

    @ApiProperty({ example: 0, description: 'CORE_SPEED_1' })
    @Prop({ required: true })
    CORE_SPEED: number;

    @ApiProperty({ example: 0, description: 'FUEL_FLOW_1' })
    @Prop({ required: true })
    FUEL_FLOW: number;

    @ApiProperty({ example: 0, description: 'OIL_PRESSURE_1' })
    @Prop({ required: true })
    OIL_PRESSURE: number;

    @ApiProperty({ example: 0, description: 'OIL_TEMPERATURE_1' })
    @Prop({ required: true })
    OIL_TEMPERATURE: number;

    @ApiProperty({ example: 0, description: 'FAN_VIB_FRONT_1' })
    @Prop({ required: true })
    FAN_VIB_FRONT: number;

    @ApiProperty({ example: 0, description: 'FAN_VIB_REAR_1' })
    @Prop({ required: true })
    FAN_VIB_REAR: number;

    @ApiProperty({ example: 0, description: 'CORE_VIB_FRONT_1' })
    @Prop({ required: true })
    CORE_VIB_FRONT: number;

    @ApiProperty({ example: 0, description: 'CORE_VIB_REAR_1' })
    @Prop({ required: true })
    CORE_VIB_REAR: number;

    @ApiProperty({ example: 0, description: 'THROTTLE_LEVER_ANGLE_1' })
    @Prop({ required: true })
    THROTTLE_LEVER_ANGLE: number;


}



export const EcmSchema = SchemaFactory.createForClass(Ecm);


EcmSchema.method('reculcFhFc', function () {
    // console.log(this.ecm)
})
