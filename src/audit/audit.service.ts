
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuditService {
    constructor(private prisma: PrismaService) { }

    // We find logs where the User belongs to the requested Brand
    async findAll(brandId: string) {
        if (!brandId) return [];

        return this.prisma.auditLog.findMany({
            where: {
                user: {
                    brandId: brandId
                }
            },
            include: {
                user: {
                    select: { fullName: true, email: true }
                }
            },
            orderBy: { createdAt: 'desc' },
            take: 100 // Limit to last 100 logs for performance
        });
    }
}
