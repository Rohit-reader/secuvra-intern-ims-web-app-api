import { Controller, Get, Post, Body, UseGuards, Request } from '@nestjs/common';
import { UsersService } from './users.service';
import { AuthGuard } from '../auth/auth.guard';
import { CreateUserDto } from './dto/create-user.dto';
import { Roles } from '../auth/decorators/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';

@Controller('users')
@UseGuards(AuthGuard, RolesGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) { }

  @Get()
  @Roles('SUPER_ADMIN', 'BRAND_ADMIN')
  findAll(@Request() req) {
    // Super Admin sees all users, Brand Admin sees only their brand's users
    if (req.user.role === 'SUPER_ADMIN') {
      return this.usersService.findAll();
    }
    return this.usersService.findByBrand(req.user.brandId);
  }

  @Post()
  @Roles('SUPER_ADMIN', 'BRAND_ADMIN')
  create(@Request() req, @Body() body: CreateUserDto) {
    // Brand Admins can only create FINANCE_ADMIN and WAREHOUSE_MANAGER roles
    if (req.user.role === 'BRAND_ADMIN' && body.role) {
      const allowedRoles = ['FINANCE_ADMIN', 'WAREHOUSE_MANAGER'];
      if (!allowedRoles.includes(body.role)) {
        throw new Error('Brand Admins can only create Finance Staff and Warehouse Managers');
      }
    }
    return this.usersService.create(req.user.brandId, body);
  }
}
