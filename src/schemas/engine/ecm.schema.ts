import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import { HydratedDocument, Types } from 'mongoose';

export type EcmDocument = HydratedDocument<Ecm>;

@Schema()
export class Ecm {

    _id: Types.ObjectId;

    @ApiProperty({ example: '25891', description: 'Aircraft MSN' })
    @Prop({ required: true })
    aircraft: string;


    @ApiProperty({ example: '2024-01-30', description: 'Flight phase' })
    @Prop({ required: true })
    phase: string;

    @ApiProperty({ example: '2024-01-30', description: 'Date' })
    @Prop({ required: true })
    date: string;

    @ApiProperty({ example: 1, description: 'ENGINE_BLEED_VALVE_1' })
    @Prop({ required: true })
    ENGINE_BLEED_VALVE_1: number;

    @ApiProperty({ example: 1, description: 'ENGINE_BLEED_VALVE_2' })
    @Prop({ required: true })
    ENGINE_BLEED_VALVE_2: number;

    @ApiProperty({ example: 0, description: 'ISOLATION_VALVE_LEFT' })
    @Prop({ required: true })
    ISOLATION_VALVE_LEFT: number;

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
    FAN_SPEED_1: number;

    @ApiProperty({ example: 0, description: 'EXHAUST_GAS_TEMP_1' })
    @Prop({ required: true })
    EXHAUST_GAS_TEMP_1: number;

    @ApiProperty({ example: 0, description: 'CORE_SPEED_1' })
    @Prop({ required: true })
    CORE_SPEED_1: number;

    @ApiProperty({ example: 0, description: 'FUEL_FLOW_1' })
    @Prop({ required: true })
    FUEL_FLOW_1: number;

    @ApiProperty({ example: 0, description: 'OIL_PRESSURE_1' })
    @Prop({ required: true })
    OIL_PRESSURE_1: number;

    @ApiProperty({ example: 0, description: 'OIL_TEMPERATURE_1' })
    @Prop({ required: true })
    OIL_TEMPERATURE_1: number;

    @ApiProperty({ example: 0, description: 'FAN_VIB_FRONT_1' })
    @Prop({ required: true })
    FAN_VIB_FRONT_1: number;

    @ApiProperty({ example: 0, description: 'FAN_VIB_REAR_1' })
    @Prop({ required: true })
    FAN_VIB_REAR_1: number;

    @ApiProperty({ example: 0, description: 'CORE_VIB_FRONT_1' })
    @Prop({ required: true })
    CORE_VIB_FRONT_1: number;

    @ApiProperty({ example: 0, description: 'CORE_VIB_REAR_1' })
    @Prop({ required: true })
    CORE_VIB_REAR_1: number;

    @ApiProperty({ example: 0, description: 'THROTTLE_LEVER_ANGLE_1' })
    @Prop({ required: true })
    THROTTLE_LEVER_ANGLE_1: number;

    @ApiProperty({ example: 0, description: 'FAN_SPEED_2' })
    @Prop({ required: true })
    FAN_SPEED_2: number;

    @ApiProperty({ example: 0, description: 'EXHAUST_GAS_TEMP_2' })
    @Prop({ required: true })
    EXHAUST_GAS_TEMP_2: number;

    @ApiProperty({ example: 0, description: 'CORE_SPEED_2' })
    @Prop({ required: true })
    CORE_SPEED_2: number;

    @ApiProperty({ example: 0, description: 'FUEL_FLOW_2' })
    @Prop({ required: true })
    FUEL_FLOW_2: number;

    @ApiProperty({ example: 0, description: 'OIL_PRESSURE_2' })
    @Prop({ required: true })
    OIL_PRESSURE_2: number;

    @ApiProperty({ example: 0, description: 'OIL_TEMPERATURE_2' })
    @Prop({ required: true })
    OIL_TEMPERATURE_2: number;

    @ApiProperty({ example: 0, description: 'FAN_VIB_FRONT_2' })
    @Prop({ required: true })
    FAN_VIB_FRONT_2: number;

    @ApiProperty({ example: 0, description: 'FAN_VIB_REAR_2' })
    @Prop({ required: true })
    FAN_VIB_REAR_2: number;

    @ApiProperty({ example: 0, description: 'CORE_VIB_FRONT_2' })
    @Prop({ required: true })
    CORE_VIB_FRONT_2: number;

    @ApiProperty({ example: 0, description: 'CORE_VIB_REAR_2' })
    @Prop({ required: true })
    CORE_VIB_REAR_2: number;

    @ApiProperty({ example: 0, description: 'THROTTLE_LEVER_ANGLE_2' })
    @Prop({ required: true })
    THROTTLE_LEVER_ANGLE_2: number;

}



export const EcmSchema = SchemaFactory.createForClass(Ecm);


EcmSchema.method('reculcFhFc', function () {
    console.log(this.ecm)
})
