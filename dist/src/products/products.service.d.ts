import { PrismaService } from '../prisma/prisma.service';
export declare class ProductsService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(brandId: string): Promise<({
        stocks: ({
            warehouse: {
                id: string;
                name: string;
                location: string | null;
                brandId: string;
                createdAt: Date;
                updatedAt: Date;
            };
        } & {
            id: string;
            productId: string;
            warehouseId: string;
            quantity: number;
            batchNumber: string | null;
            expiryDate: Date | null;
            updatedAt: Date;
        })[];
    } & {
        id: string;
        sku: string;
        name: string;
        description: string | null;
        categoryId: string | null;
        brandId: string;
        basePrice: import("@prisma/client/runtime/library").Decimal;
        costPrice: import("@prisma/client/runtime/library").Decimal | null;
        taxRate: import("@prisma/client/runtime/library").Decimal;
        imageUrl: string | null;
        unit: string;
        barcode: string | null;
        minStockLevel: number;
        createdAt: Date;
        updatedAt: Date;
    })[]>;
    create(brandId: string, data: any): Promise<{
        id: string;
        sku: string;
        name: string;
        description: string | null;
        categoryId: string | null;
        brandId: string;
        basePrice: import("@prisma/client/runtime/library").Decimal;
        costPrice: import("@prisma/client/runtime/library").Decimal | null;
        taxRate: import("@prisma/client/runtime/library").Decimal;
        imageUrl: string | null;
        unit: string;
        barcode: string | null;
        minStockLevel: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
