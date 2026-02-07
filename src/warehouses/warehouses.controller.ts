import { Controller, Get, Post, Body, UseGuards, Request } from '@nestjs/common';
import { WarehousesService } from './warehouses.service';
import { AuthGuard } from '../auth/auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CreateWarehouseDto } from './dto/create-warehouse.dto';

@Controller('warehouses')
@UseGuards(AuthGuard, RolesGuard)
export class WarehousesController {
    constructor(private readonly warehousesService: WarehousesService) { }

    @Get()
    findAll() {
        return this.warehousesService.findAll();
    }

    @Post()
    @Roles('SUPER_ADMIN')
    create(@Request() req, @Body() body: CreateWarehouseDto) {
        return this.warehousesService.create(req.user.brandId, body);
    }
}
