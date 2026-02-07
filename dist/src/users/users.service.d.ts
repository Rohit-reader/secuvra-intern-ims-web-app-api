import { PrismaService } from '../prisma/prisma.service';
export declare class UsersService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<({
        brand: {
            id: string;
            name: string;
            slug: string;
            logoUrl: string | null;
            taxId: string | null;
            status: import(".prisma/client").$Enums.BrandStatus;
            createdAt: Date;
            updatedAt: Date;
        } | null;
        assignedWarehouse: {
            id: string;
            name: string;
            location: string | null;
            brandId: string;
            createdAt: Date;
            updatedAt: Date;
        } | null;
    } & {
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
    })[]>;
    findByBrand(brandId: string): Promise<({
        brand: {
            id: string;
            name: string;
            slug: string;
            logoUrl: string | null;
            taxId: string | null;
            status: import(".prisma/client").$Enums.BrandStatus;
            createdAt: Date;
            updatedAt: Date;
        } | null;
        assignedWarehouse: {
            id: string;
            name: string;
            location: string | null;
            brandId: string;
            createdAt: Date;
            updatedAt: Date;
        } | null;
    } & {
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
    })[]>;
    create(brandId: string, data: any): Promise<{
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
    }>;
}
