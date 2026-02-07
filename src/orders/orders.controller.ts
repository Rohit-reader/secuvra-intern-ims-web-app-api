
import { Controller, Get, Post, Body, UseGuards, Request, Patch, Param } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { AuthGuard } from '../auth/auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';

@Controller('orders')
@UseGuards(AuthGuard, RolesGuard)
export class OrdersController {
    constructor(private readonly ordersService: OrdersService) { }

    @Get()
    findAll(@Request() req) {
        return this.ordersService.findAll(req.user.brandId);
    }

    @Post()
    create(@Request() req, @Body() body: CreateOrderDto) {
        return this.ordersService.create(req.user.brandId, req.user.sub, body);
    }

    @Patch(':id/status')
    @Roles('WAREHOUSE_MANAGER', 'BRAND_ADMIN', 'SUPER_ADMIN', 'FINANCE_ADMIN')
    updateStatus(@Request() req, @Param('id') id: string, @Body() body: UpdateOrderStatusDto) {
        return this.ordersService.updateStatus(id, req.user.brandId, body.status);
    }
}
