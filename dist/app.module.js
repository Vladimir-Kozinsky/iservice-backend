"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const app_service_1 = require("./app.service");
const auth_module_1 = require("./auth/auth.module");
const mongoose_1 = require("@nestjs/mongoose");
const unit_module_1 = require("./Unit/unit.module");
const tool_module_1 = require("./tool/tool.module");
const request_module_1 = require("./request/request.module");
const order_module_1 = require("./order/order.module");
const engine_module_1 = require("./Engine/engine.module");
const aircraft_module_1 = require("./Aircraft/aircraft.module");
const apu_module_1 = require("./Apu/apu.module");
const leg_module_1 = require("./Leg/leg.module");
const gear_module_1 = require("./Gear/gear.module");
let AppModule = class AppModule {
};
AppModule = __decorate([
    (0, common_1.Module)({
        imports: [mongoose_1.MongooseModule.forRoot('mongodb+srv://user1:user1@cluster0.73gv4by.mongodb.net/?appName=Cluster0'),
            auth_module_1.AuthModule, unit_module_1.UnitModule, tool_module_1.ToolModule, request_module_1.RequestModule, order_module_1.OrderModule, aircraft_module_1.AircraftModule, engine_module_1.EngineModule, apu_module_1.ApuModule, leg_module_1.LegModule, gear_module_1.GearModule],
        controllers: [],
        providers: [app_service_1.AppService],
    })
], AppModule);
exports.AppModule = AppModule;
//# sourceMappingURL=app.module.js.map