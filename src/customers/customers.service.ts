
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CustomersService {
    constructor(private prisma: PrismaService) { }

    async findAll(brandId: string) {
        if (!brandId) return [];
        return this.prisma.customer.findMany({
            where: { brandId },
            orderBy: { fullName: 'asc' }
        });
    }

    async create(brandId: string, data: any) {
        return this.prisma.customer.create({
            data: {
                ...data,
                brandId
            }
        });
    }
}
