
import { PrismaClient } from '@prisma/client';
import * as argon2 from 'argon2';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Seeding database...');

    // 1. Create a Brand
    const brand = await prisma.brand.upsert({
        where: { slug: 'stockpro-global' },
        update: {},
        create: {
            name: 'StockPro Global',
            slug: 'stockpro-global',
            status: 'ACTIVE',
        },
    });

    // 2. Create Super Admin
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

    // 3. Create Brand Admin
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

    // 4. Create Warehouse
    // Check if warehouse already exists to avoid unique constraint errors if name is unique, though seed logic usually upserts.
    // Warehouse model does not have a unique field other than ID, so we might create duplicates if we just run create.
    // However, for seeding, let's try to find first or create.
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

    // 5. Create Warehouse Manager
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

    // 6. Create Finance Admin (Finance / Admin Staff)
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
