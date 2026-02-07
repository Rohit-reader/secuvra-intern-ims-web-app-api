
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('🚀 Setting up default brand and users...');

    // 1. Create or Find the Default Brand
    let brand = await prisma.brand.findFirst();
    if (!brand) {
        brand = await prisma.brand.create({
            data: {
                name: 'Default Enterprise',
                slug: 'default-enterprise',
                status: 'ACTIVE'
            }
        });
        console.log('✅ Created new brand:', brand.name);
    } else {
        console.log('ℹ️ Found existing brand:', brand.name);
    }

    // 2. Assign Brand to all Users who don't have one
    const result = await prisma.user.updateMany({
        where: {
            OR: [
                { brandId: null },
                { brandId: '' }
            ]
        },
        data: {
            brandId: brand.id
        }
    });

    console.log(`✅ Updated ${result.count} users with brand: ${brand.name}`);
}

main()
    .catch((e) => {
        console.error('❌ Setup failed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
