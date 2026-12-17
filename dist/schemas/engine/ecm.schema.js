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
Object.defineProperty(exports, "__esModule", { value: true });
exports.EcmSchema = exports.Ecm = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const swagger_1 = require("@nestjs/swagger");
let Ecm = class Ecm {
};
__decorate([
    (0, swagger_1.ApiProperty)({ example: '25891', description: 'Aircraft MSN' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Ecm.prototype, "aircraft", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2024-01-30', description: 'Flight phase' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Ecm.prototype, "phase", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2024-01-30', description: 'Date' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Ecm.prototype, "date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, description: 'ENGINE_BLEED_VALVE_1' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Ecm.prototype, "ENGINE_BLEED_VALVE_1", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, description: 'ENGINE_BLEED_VALVE_2' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Ecm.prototype, "ENGINE_BLEED_VALVE_2", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0, description: 'ISOLATION_VALVE_LEFT' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Ecm.prototype, "ISOLATION_VALVE_LEFT", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0, description: 'ECS_PACK_VALVE_1' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Ecm.prototype, "ECS_PACK_VALVE_1", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0, description: 'ECS_PACK_VALVE_2' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Ecm.prototype, "ECS_PACK_VALVE_2", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 33000, description: 'ALTITUDE' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Ecm.prototype, "ALTITUDE", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 17, description: 'TOTAL_AIR_TEMPERATURE' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Ecm.prototype, "TOTAL_AIR_TEMPERATURE", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0, description: 'COMPUTED_AIR_SPEED' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Ecm.prototype, "COMPUTED_AIR_SPEED", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0.3, description: 'MACH' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Ecm.prototype, "MACH", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0, description: 'FAN_SPEED_1' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Ecm.prototype, "FAN_SPEED_1", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0, description: 'EXHAUST_GAS_TEMP_1' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Ecm.prototype, "EXHAUST_GAS_TEMP_1", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0, description: 'CORE_SPEED_1' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Ecm.prototype, "CORE_SPEED_1", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0, description: 'FUEL_FLOW_1' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Ecm.prototype, "FUEL_FLOW_1", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0, description: 'OIL_PRESSURE_1' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Ecm.prototype, "OIL_PRESSURE_1", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0, description: 'OIL_TEMPERATURE_1' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Ecm.prototype, "OIL_TEMPERATURE_1", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0, description: 'FAN_VIB_FRONT_1' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Ecm.prototype, "FAN_VIB_FRONT_1", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0, description: 'FAN_VIB_REAR_1' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Ecm.prototype, "FAN_VIB_REAR_1", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0, description: 'CORE_VIB_FRONT_1' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Ecm.prototype, "CORE_VIB_FRONT_1", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0, description: 'CORE_VIB_REAR_1' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Ecm.prototype, "CORE_VIB_REAR_1", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0, description: 'THROTTLE_LEVER_ANGLE_1' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Ecm.prototype, "THROTTLE_LEVER_ANGLE_1", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0, description: 'FAN_SPEED_2' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Ecm.prototype, "FAN_SPEED_2", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0, description: 'EXHAUST_GAS_TEMP_2' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Ecm.prototype, "EXHAUST_GAS_TEMP_2", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0, description: 'CORE_SPEED_2' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Ecm.prototype, "CORE_SPEED_2", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0, description: 'FUEL_FLOW_2' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Ecm.prototype, "FUEL_FLOW_2", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0, description: 'OIL_PRESSURE_2' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Ecm.prototype, "OIL_PRESSURE_2", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0, description: 'OIL_TEMPERATURE_2' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Ecm.prototype, "OIL_TEMPERATURE_2", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0, description: 'FAN_VIB_FRONT_2' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Ecm.prototype, "FAN_VIB_FRONT_2", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0, description: 'FAN_VIB_REAR_2' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Ecm.prototype, "FAN_VIB_REAR_2", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0, description: 'CORE_VIB_FRONT_2' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Ecm.prototype, "CORE_VIB_FRONT_2", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0, description: 'CORE_VIB_REAR_2' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Ecm.prototype, "CORE_VIB_REAR_2", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0, description: 'THROTTLE_LEVER_ANGLE_2' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Ecm.prototype, "THROTTLE_LEVER_ANGLE_2", void 0);
Ecm = __decorate([
    (0, mongoose_1.Schema)()
], Ecm);
exports.Ecm = Ecm;
exports.EcmSchema = mongoose_1.SchemaFactory.createForClass(Ecm);
exports.EcmSchema.method('reculcFhFc', function () {
    console.log(this.ecm);
});
//# sourceMappingURL=ecm.schema.js.map