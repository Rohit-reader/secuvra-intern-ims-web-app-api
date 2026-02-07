import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class WarehousesService {
    constructor(private prisma: PrismaService) { }

    async findAll() {
        return this.prisma.warehouse.findMany({
            include: {
                stocks: true,
                managers: true,
            }
        });
    }

    async create(brandId: string, data: any) {
        return this.prisma.warehouse.create({
            data: {
                ...data,
                brandId
            }
        });
    }
}
