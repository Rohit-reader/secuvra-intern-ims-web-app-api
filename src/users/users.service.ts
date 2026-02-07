import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as argon2 from 'argon2';

@Injectable()
export class UsersService {
    constructor(private prisma: PrismaService) { }

    async findAll() {
        return this.prisma.user.findMany({
            include: {
                brand: true,
                assignedWarehouse: true,
            }
        });
    }

    async findByBrand(brandId: string) {
        return this.prisma.user.findMany({
            where: { brandId },
            include: {
                brand: true,
                assignedWarehouse: true,
            }
        });
    }

    async create(brandId: string, data: any) {
        const { password, ...rest } = data;
        const passwordHash = await argon2.hash(password);

        return this.prisma.user.create({
            data: {
                ...rest,
                passwordHash,
                brandId
            }
        });
    }
}
