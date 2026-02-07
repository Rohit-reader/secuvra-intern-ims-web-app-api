
import { Controller, Get, Post, Body, UseGuards, Request } from '@nestjs/common';
import { CustomersService } from './customers.service';
import { AuthGuard } from '../auth/auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CreateCustomerDto } from './dto/create-customer.dto';

@Controller('customers')
@UseGuards(AuthGuard, RolesGuard)
export class CustomersController {
    constructor(private readonly customersService: CustomersService) { }

    @Get()
    findAll(@Request() req) {
        return this.customersService.findAll(req.user.brandId);
    }

    @Post()
    @Roles('FINANCE_ADMIN', 'BRAND_ADMIN', 'SUPER_ADMIN')
    create(@Request() req, @Body() body: CreateCustomerDto) {
        return this.customersService.create(req.user.brandId, body);
    }
}
