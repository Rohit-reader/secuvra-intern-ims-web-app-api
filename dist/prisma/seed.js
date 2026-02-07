"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const argon2 = __importStar(require("argon2"));
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('🌱 Seeding database...');
    const brand = await prisma.brand.upsert({
        where: { slug: 'stockpro-global' },
        update: {},
        create: {
            name: 'StockPro Global',
            slug: 'stockpro-global',
            status: 'ACTIVE',
        },
    });
    const passwordHash = await argon2.hash('admin123');
    const user = await prisma.user.upsert({
        where: { email: 'admin@stockpro.com' },
        update: {},
        create: {
            email: 'admin@stockpro.com',
            fullName: 'Super Admin',
            passwordHash,
            role: 'SUPER_ADMIN',
        },
    });
    const brandAdmin = await prisma.user.upsert({
        where: { email: 'brand_admin@stockpro.com' },
        update: {},
        create: {
            email: 'brand_admin@stockpro.com',
            fullName: 'Brand Admin',
            passwordHash,
            role: 'BRAND_ADMIN',
            brandId: brand.id,
        },
    });
    let warehouse = await prisma.warehouse.findFirst({
        where: { name: 'Main Warehouse' }
    });
    if (!warehouse) {
        warehouse = await prisma.warehouse.create({
            data: {
                name: 'Main Warehouse',
                brandId: brand.id,
            }
        });
    }
    const warehouseManager = await prisma.user.upsert({
        where: { email: 'manager@stockpro.com' },
        update: {},
        create: {
            email: 'manager@stockpro.com',
            fullName: 'Warehouse Manager',
            passwordHash,
            role: 'WAREHOUSE_MANAGER',
            brandId: brand.id,
            assignedWarehouseId: warehouse.id,
        },
    });
    const financeAdmin = await prisma.user.upsert({
        where: { email: 'finance@stockpro.com' },
        update: {},
        create: {
            email: 'finance@stockpro.com',
            fullName: 'Finance Staff',
            passwordHash,
            role: 'FINANCE_ADMIN',
            brandId: brand.id,
        },
    });
    console.log(`✅ Seeded Brand: ${brand.name}`);
    console.log(`✅ Seeded User: ${user.email} (Password: admin123)`);
    console.log(`✅ Seeded User: ${brandAdmin.email} (Password: admin123)`);
    console.log(`✅ Seeded User: ${warehouseManager.email} (Password: admin123)`);
    console.log(`✅ Seeded User: ${financeAdmin.email} (Password: admin123)`);
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map