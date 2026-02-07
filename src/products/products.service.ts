
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ProductsService {
    constructor(private prisma: PrismaService) { }

    async findAll(brandId: string) {
        if (!brandId) return [];
        return this.prisma.product.findMany({
            where: { brandId },
            include: {
                stocks: {
                    include: { warehouse: true }
                }
            },
            orderBy: { createdAt: 'desc' }
        });
    }

    async create(brandId: string, data: any) {
        return this.prisma.product.create({
            data: {
                ...data,
                brandId,
                basePrice: data.basePrice || 0,
            }
        });
    }
}
