"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FinanceController = void 0;
const common_1 = require("@nestjs/common");
const auth_guard_1 = require("../auth/auth.guard");
const roles_guard_1 = require("../auth/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
let FinanceController = class FinanceController {
    constructor() { }
    getInvoices(req) {
        return [
            { id: '1', orderId: 'ORD001', amount: 5000, status: 'PAID', date: '2026-02-01' },
            { id: '2', orderId: 'ORD002', amount: 3500, status: 'PENDING', date: '2026-02-03' },
        ];
    }
    getPayments(req) {
        return [
            { id: 'P1', invoiceId: '1', amount: 5000, method: 'BANK_TRANSFER', date: '2026-02-02' },
        ];
    }
    getTaxes(req) {
        return [
            { id: 'T1', type: 'GST', amount: 900, status: 'FILED', period: 'Jan 2026' },
        ];
    }
    getCreditNotes(req) {
        return [
            { id: 'CN1', customerId: 'C1', amount: 200, reason: 'Damaged Goods', status: 'ISSUED' },
        ];
    }
    createSettlement(req, body) {
        return { message: 'Settlement processed', ...body };
    }
};
exports.FinanceController = FinanceController;
__decorate([
    (0, common_1.Get)('invoices'),
    (0, roles_decorator_1.Roles)('FINANCE_ADMIN', 'SUPER_ADMIN'),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], FinanceController.prototype, "getInvoices", null);
__decorate([
    (0, common_1.Get)('payments'),
    (0, roles_decorator_1.Roles)('FINANCE_ADMIN', 'SUPER_ADMIN'),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], FinanceController.prototype, "getPayments", null);
__decorate([
    (0, common_1.Get)('taxes'),
    (0, roles_decorator_1.Roles)('FINANCE_ADMIN', 'SUPER_ADMIN'),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], FinanceController.prototype, "getTaxes", null);
__decorate([
    (0, common_1.Get)('credit-notes'),
    (0, roles_decorator_1.Roles)('FINANCE_ADMIN', 'SUPER_ADMIN'),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], FinanceController.prototype, "getCreditNotes", null);
__decorate([
    (0, common_1.Post)('settlements'),
    (0, roles_decorator_1.Roles)('FINANCE_ADMIN', 'SUPER_ADMIN'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], FinanceController.prototype, "createSettlement", null);
exports.FinanceController = FinanceController = __decorate([
    (0, common_1.Controller)('finance'),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard, roles_guard_1.RolesGuard),
    __metadata("design:paramtypes", [])
], FinanceController);
//# sourceMappingURL=finance.controller.js.map