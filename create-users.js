// Quick script to create test users
// Run with: node create-users.js

const { PrismaClient } = require('@prisma/client');
const argon2 = require('argon2');

const prisma = new PrismaClient();

async function main() {
    console.log('🔐 Creating test users...');

    const passwordHash = await argon2.hash('admin123');

    // 1. Create or get brand
    const brand = await prisma.brand.upsert({
        where: { slug: 'stockpro-global' },
        update: {},
        create: {
            name: 'StockPro Global',
            slug: 'stockpro-global',
            status: 'ACTIVE',
        },
    });
    console.log('✅ Brand created:', brand.name);

    // 2. Create warehouse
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
    console.log('✅ Warehouse created:', warehouse.name);

    // 3. Create Super Admin
    await prisma.user.upsert({
        where: { email: 'admin@stockpro.com' },
        update: { passwordHash },
        create: {
            email: 'admin@stockpro.com',
            fullName: 'Super Admin',
            passwordHash,
            role: 'SUPER_ADMIN',
        },
    });
    console.log('✅ User: admin@stockpro.com (Password: admin123)');

    // 4. Create Brand Admin
    await prisma.user.upsert({
        where: { email: 'brand_admin@stockpro.com' },
        update: { passwordHash, brandId: brand.id },
        create: {
            email: 'brand_admin@stockpro.com',
            fullName: 'Brand Admin',
            passwordHash,
            role: 'BRAND_ADMIN',
            brandId: brand.id,
        },
    });
    console.log('✅ User: brand_admin@stockpro.com (Password: admin123)');

    // 5. Create Warehouse Manager
    await prisma.user.upsert({
        where: { email: 'manager@stockpro.com' },
        update: { passwordHash, brandId: brand.id, assignedWarehouseId: warehouse.id },
        create: {
            email: 'manager@stockpro.com',
            fullName: 'Warehouse Manager',
            passwordHash,
            role: 'WAREHOUSE_MANAGER',
            brandId: brand.id,
            assignedWarehouseId: warehouse.id,
        },
    });
    console.log('✅ User: manager@stockpro.com (Password: admin123)');

    // 6. Create Finance Admin
    await prisma.user.upsert({
        where: { email: 'finance@stockpro.com' },
        update: { passwordHash, brandId: brand.id },
        create: {
            email: 'finance@stockpro.com',
            fullName: 'Finance Staff',
            passwordHash,
            role: 'FINANCE_ADMIN',
            brandId: brand.id,
        },
    });
    console.log('✅ User: finance@stockpro.com (Password: admin123)');

    console.log('\n🎉 All users created successfully!');
    console.log('\nYou can now log in with:');
    console.log('- admin@stockpro.com / admin123 (Super Admin)');
    console.log('- brand_admin@stockpro.com / admin123 (Brand Admin)');
    console.log('- manager@stockpro.com / admin123 (Warehouse Manager)');
    console.log('- finance@stockpro.com / admin123 (Finance Staff)');
}

main()
    .catch((e) => {
        console.error('❌ Error:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
