import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty } from "class-validator";

export class trackingNumberDto {

    @ApiProperty({ example: '2678589134', description: 'Tracking Number' })
    @IsNotEmpty()
    readonly trackingNumber: string;

    @ApiProperty({ example: 'AWP78687', description: 'PO Number' })
    @IsNotEmpty()
    readonly poNumber: string;

}
