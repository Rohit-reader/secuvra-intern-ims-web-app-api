import { PrismaService } from '../prisma/prisma.service';
export declare class CustomersService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(brandId: string): Promise<{
        id: string;
        fullName: string;
        phoneNumber: string | null;
        email: string | null;
        address: string | null;
        brandId: string;
        createdAt: Date;
    }[]>;
    create(brandId: string, data: any): Promise<{
        id: string;
        fullName: string;
        phoneNumber: string | null;
        email: string | null;
        address: string | null;
        brandId: string;
        createdAt: Date;
    }>;
}
