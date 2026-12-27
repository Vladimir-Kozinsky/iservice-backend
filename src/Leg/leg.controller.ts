import { Controller, HttpCode, Get, Post, Body, Param, Req, Query, UseInterceptors, UploadedFile, BadRequestException } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { LegService } from './leg.service';
import { CreateLegDto } from 'src/dto/leg/create-leg.dto';
import { Types } from 'mongoose';
import { GetLegsDto } from 'src/dto/leg/get-legs.dto';
import { ResponseLegsDto } from 'src/dto/leg/response-legs.dto';
import { GetPrintLegsDto } from 'src/dto/leg/get-print-legs.dto';
import { DeleteLegDto } from 'src/dto/leg/delete-leg.dto';
import { Leg } from 'src/schemas/leg/leg.schema';
import { FileInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer'

@ApiTags('Leg')
@Controller('leg')
export class LegController {
    constructor(private readonly legService: LegService) { }

    @ApiOperation({ summary: 'Get legs' })
    @ApiResponse({ status: 201, type: ResponseLegsDto })
    @Get('/legs')
    @HttpCode(201)
    async getAircafts(@Query() getLegsDto: GetLegsDto) {
        return await this.legService.getLegs(getLegsDto);
    }

    @ApiOperation({ summary: 'Get ten legs' })
    @ApiResponse({ status: 201, type: [Leg] })
    @Get('/legs/last')
    @HttpCode(201)
    async getLastTenLegs(@Query() getLastTenLegsDto: { aircraft: string }) {
        return await this.legService.getLastTenLegs(getLastTenLegsDto.aircraft);
    }

    @ApiOperation({ summary: 'Get legs for print' })
    @ApiResponse({ status: 201, type: [Leg] })
    @Get('/legs/print')
    @HttpCode(201)
    async getPrintLegs(@Query() getPrintLegsDto: GetPrintLegsDto) {
        return await this.legService.getPrintLegs(getPrintLegsDto);
    }

    @ApiOperation({ summary: 'Create leg' })
    @ApiResponse({ status: 201, type: Leg })
    @Post('/create')
    @HttpCode(201)
    async createLeg(@Body() createLegDto: CreateLegDto) {
        return await this.legService.createLeg(createLegDto);
    }


    @ApiOperation({ summary: 'Delete leg' })
    @ApiResponse({ status: 201, type: Types.ObjectId })
    @Post('/delete')
    @HttpCode(201)
    async deleteLeg(@Body() deleteLegDto: Leg) {
        return await this.legService.deleteLeg(deleteLegDto);
    }
    @ApiOperation({ summary: 'Recognize file' })
    @ApiResponse({ status: 201, type: Leg })
    @Post('recognize')
    @UseInterceptors(
        FileInterceptor('file', {
            storage: memoryStorage(),
            limits: {
                fileSize: 4 * 1024 * 1024,
            },
        }),
    )
    async recognize(
        @UploadedFile() file: Express.Multer.File,
    ) {
        if (!file?.buffer) {
            throw new BadRequestException('Image required');
        }

        return await this.legService.recognize(file.buffer,);
    }
}
