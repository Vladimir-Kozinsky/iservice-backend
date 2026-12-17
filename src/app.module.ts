import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { MongooseModule } from '@nestjs/mongoose';
import { UnitModule } from './Unit/unit.module';
import { ToolModule } from './tool/tool.module';
import { RequestModule } from './request/request.module';
import { OrderModule } from './order/order.module';
import { EngineModule } from './Engine/engine.module';
import { AircraftModule } from './Aircraft/aircraft.module';

@Module({
  imports: [MongooseModule.forRoot('mongodb+srv://user1:user1@cluster0.73gv4by.mongodb.net/?appName=Cluster0'),
    AuthModule, UnitModule, ToolModule, RequestModule, OrderModule, AircraftModule, EngineModule],
  controllers: [],
  providers: [AppService],
})
export class AppModule {}
