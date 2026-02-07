
import { Controller, Get, Post, Body, UseGuards, Request } from '@nestjs/common';
import { ProductsService } from './products.service';
import { AuthGuard } from '../auth/auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

import { CreateProductDto } from './dto/create-product.dto';

@Controller('products')
@UseGuards(AuthGuard, RolesGuard)
export class ProductsController {
    constructor(private readonly productsService: ProductsService) { }

    @Get()
    findAll(@Request() req) {
        // brandId comes from the JWT via AuthGuard
        return this.productsService.findAll(req.user.brandId);
    }

    @Post()
    @Roles('BRAND_ADMIN', 'SUPER_ADMIN')
    create(@Request() req, @Body() body: CreateProductDto) {
        return this.productsService.create(req.user.brandId, body);
    }
}
