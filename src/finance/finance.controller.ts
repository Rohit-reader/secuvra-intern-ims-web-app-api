
import { Controller, Get, Post, Body, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('finance')
@UseGuards(AuthGuard, RolesGuard)
export class FinanceController {
    constructor() { }

    @Get('invoices')
    @Roles('FINANCE_ADMIN', 'SUPER_ADMIN')
    getInvoices(@Request() req) {
        // Mock data for now
        return [
            { id: '1', orderId: 'ORD001', amount: 5000, status: 'PAID', date: '2026-02-01' },
            { id: '2', orderId: 'ORD002', amount: 3500, status: 'PENDING', date: '2026-02-03' },
        ];
    }

    @Get('payments')
    @Roles('FINANCE_ADMIN', 'SUPER_ADMIN')
    getPayments(@Request() req) {
        return [
            { id: 'P1', invoiceId: '1', amount: 5000, method: 'BANK_TRANSFER', date: '2026-02-02' },
        ];
    }

    @Get('taxes')
    @Roles('FINANCE_ADMIN', 'SUPER_ADMIN')
    getTaxes(@Request() req) {
        return [
            { id: 'T1', type: 'GST', amount: 900, status: 'FILED', period: 'Jan 2026' },
        ];
    }

    @Get('credit-notes')
    @Roles('FINANCE_ADMIN', 'SUPER_ADMIN')
    getCreditNotes(@Request() req) {
        return [
            { id: 'CN1', customerId: 'C1', amount: 200, reason: 'Damaged Goods', status: 'ISSUED' },
        ];
    }

    @Post('settlements')
    @Roles('FINANCE_ADMIN', 'SUPER_ADMIN')
    createSettlement(@Request() req, @Body() body: any) {
        return { message: 'Settlement processed', ...body };
    }
}
