import { Controller, Get, UseGuards, Request } from '@nestjs/common';
import { AuditService } from './audit.service';
import { AuthGuard } from '../auth/auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('audit')
@UseGuards(AuthGuard, RolesGuard)
@Roles('SUPER_ADMIN')
export class AuditController {
    constructor(private readonly auditService: AuditService) { }

    @Get()
    findAll(@Request() req) {
        return this.auditService.findAll(req.user.brandId);
    }
}
