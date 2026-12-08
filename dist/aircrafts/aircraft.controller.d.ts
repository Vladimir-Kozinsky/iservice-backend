import { AircraftService } from './aircraft.service';
import { InstallApuDto } from 'src/dto/apu/install-apu.dto';
import { CreateAircraftDto } from 'src/dto/aircraft/create-aircraft.dto';
import { InstallEngineDto } from 'src/dto/engine/install-engine.dto';
import { InstallGearDto } from 'src/dto/gear/install-gear.dto';
import { CreateLimitDto } from 'src/dto/aircraft/create-limit.dto';
import { DeleteLimitDto } from 'src/dto/aircraft/delete-limit.dto';
export declare class AircraftController {
    private readonly aircraftService;
    constructor(aircraftService: AircraftService);
    add(createAircraftDto: CreateAircraftDto): Promise<any>;
    getAircafts(): Promise<any>;
    installEngine(installDataDto: InstallEngineDto): Promise<any>;
    removeEngine(removalDataDto: InstallEngineDto): Promise<any>;
    installApu(installDataDto: InstallApuDto): Promise<any>;
    removeApu(removalDataDto: InstallApuDto): Promise<any>;
    addLimit(createLimitDto: CreateLimitDto): Promise<any>;
    delLimit(deleteLimitDto: DeleteLimitDto): Promise<any>;
    installGear(installDataDto: InstallGearDto): Promise<any>;
    removeGear(removalDataDto: InstallGearDto): Promise<any>;
    updateLimit(deleteLimitDto: DeleteLimitDto): Promise<any>;
}
