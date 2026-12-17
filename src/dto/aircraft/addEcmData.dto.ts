import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty } from "class-validator";

export class AddEcmDataDto {
  @ApiProperty({ example: '[27520, 892333]', description: "engines esn" })
  @IsNotEmpty()
  readonly engines: string[];

  @ApiProperty({ example: '7Q-ASC#TAKEOFF#01-Dec-2026 04:40:34#1#1#0#1#1#5740#17.8#1', description: "ECM data" })
  @IsNotEmpty()
  readonly cruise: string;

  @ApiProperty({ example: '7Q-ASC#TAKEOFF#01-Dec-2026 04:40:34#1#1#0#1#1#5740#17.8#1', description: "ECM data" })
  @IsNotEmpty()
  readonly takeoff: string;

}