import { PrismaService } from '../prisma/prisma.service';
export declare class WarehousesService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<({
        managers: {
            id: string;
            email: string;
            passwordHash: string;
            fullName: string;
            role: import(".prisma/client").$Enums.UserRole;
            isActive: boolean;
            lastLoginAt: Date | null;
            brandId: string | null;
            assignedWarehouseId: string | null;
            createdAt: Date;
            updatedAt: Date;
        }[];
        stocks: {
            id: string;
            productId: string;
            warehouseId: string;
            quantity: number;
            batchNumber: string | null;
            expiryDate: Date | null;
            updatedAt: Date;
        }[];
    } & {
        id: string;
        name: string;
        location: string | null;
        brandId: string;
        createdAt: Date;
        updatedAt: Date;
    })[]>;
    create(brandId: string, data: any): Promise<{
        id: string;
        name: string;
        location: string | null;
        brandId: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
