import {
  BadRequestException, Body, Controller, Delete, Get, HttpCode,
  Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { EquipmentsService } from './equipments.service.js';
import { CreateEquipmentDto } from './dto/create-equipment.dto.js';
import { UpdateEquipmentDto } from './dto/update-equipment.dto.js';

const MAX_LIMIT = 50;
const VALID_TYPES = ['camera', 'laptop', 'sensor', 'projector'];
const VALID_STATUSES = ['available', 'borrowed', 'repair'];

@Controller({ path: 'equipments', version: '1' })
export class EquipmentsController {
  constructor(private readonly equipmentsService: EquipmentsService) {}

  @Get()
  findAll(
    @Query('type') type?: string,
    @Query('status') status?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    const pageNumber = Number(page);
    const limitNumber = Number(limit);
    if (!Number.isInteger(pageNumber) || pageNumber < 1) {
      throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
    }
    if (!Number.isInteger(limitNumber) || limitNumber < 1 || limitNumber > MAX_LIMIT) {
      throw new BadRequestException(`limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`);
    }
    if (type !== undefined && !VALID_TYPES.includes(type)) {
      throw new BadRequestException(`type ต้องเป็นหนึ่งใน ${VALID_TYPES.join(', ')}`);
    }
    if (status !== undefined && !VALID_STATUSES.includes(status)) {
      throw new BadRequestException(`status ต้องเป็นหนึ่งใน ${VALID_STATUSES.join(', ')}`);
    }
    return this.equipmentsService.findAll(type, status, pageNumber, limitNumber);
  }

  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    return { data: this.equipmentsService.search(q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.equipmentsService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateEquipmentDto) {
    this.validatePayload(dto, false);
    return this.equipmentsService.create(dto);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateEquipmentDto) {
    this.validatePayload(dto, true);
    return this.equipmentsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.equipmentsService.remove(id);
  }

  private validatePayload(dto: Partial<CreateEquipmentDto>, isPartial: boolean) {
    if (!dto || typeof dto !== 'object') {
      throw new BadRequestException('ข้อมูลใน Body ไม่ถูกต้อง');
    }
    if (!isPartial || dto.name !== undefined) {
      if (typeof dto.name !== 'string' || dto.name.trim().length < 1 || dto.name.trim().length > 120) {
        throw new BadRequestException('name ต้องเป็นข้อความความยาว 1 ถึง 120 อักขระ');
      }
    }
    if (!isPartial || dto.type !== undefined) {
      if (typeof dto.type !== 'string' || !VALID_TYPES.includes(dto.type)) {
        throw new BadRequestException(`type ต้องเป็นหนึ่งใน ${VALID_TYPES.join(', ')}`);
      }
    }
    if (!isPartial || dto.status !== undefined) {
      if (typeof dto.status !== 'string' || !VALID_STATUSES.includes(dto.status)) {
        throw new BadRequestException(`status ต้องเป็นหนึ่งใน ${VALID_STATUSES.join(', ')}`);
      }
    }
    if (!isPartial || dto.pricePerDay !== undefined) {
      if (typeof dto.pricePerDay !== 'number' || !Number.isInteger(dto.pricePerDay) || dto.pricePerDay < 0 || dto.pricePerDay > 5000) {
        throw new BadRequestException('pricePerDay ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5000');
      }
    }
    if (!isPartial || dto.year !== undefined) {
      if (typeof dto.year !== 'number' || !Number.isInteger(dto.year) || dto.year < 2550 || dto.year > 2569) {
        throw new BadRequestException('year ต้องเป็นจำนวนเต็มตั้งแต่ 2550 ถึง 2569');
      }
    }
  }
}