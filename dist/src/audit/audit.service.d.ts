import { PrismaService } from '../prisma/prisma.service';
export declare class AuditService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(brandId: string): Promise<({
        user: {
            email: string;
            fullName: string;
        };
    } & {
        id: string;
        userId: string;
        action: string;
        entity: string;
        entityId: string;
        details: import(".prisma/client").Prisma.JsonValue | null;
        ipAddress: string | null;
        userAgent: string | null;
        createdAt: Date;
    })[]>;
}
