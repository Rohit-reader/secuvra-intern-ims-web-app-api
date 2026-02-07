"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('🚀 Setting up default brand and users...');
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
    }
    else {
        console.log('ℹ️ Found existing brand:', brand.name);
    }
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
//# sourceMappingURL=setup-brand.js.map