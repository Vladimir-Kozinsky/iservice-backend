import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty } from "class-validator";

export class GetEcmDataDto {
  @ApiProperty({ example: '[27520, 892333]', description: "engines esn" })
  @IsNotEmpty()
  readonly engines: string[];

  @ApiProperty({ example: '01-Dec-2026', description: "Date from" })
  readonly from: string;

  @ApiProperty({ example: '01-Dec-2026', description: "Date till" })
  readonly to: string;

  @ApiProperty({ example: '180', description: "ECM data range" })
  @IsNotEmpty()
  readonly range: number;

}