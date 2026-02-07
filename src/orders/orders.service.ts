
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class OrdersService {
    constructor(private prisma: PrismaService) { }

    async findAll(brandId: string) {
        if (!brandId) return [];
        return this.prisma.order.findMany({
            where: { brandId },
            include: {
                customer: true,
                items: true,
            },
            orderBy: { createdAt: 'desc' }
        });
    }

    async create(brandId: string, userId: string, data: any) {
        // Basic order creation logic
        // Expects: customerId, items: [{ productId, quantity, unitPrice }]
        const items = data.items || [];
        const totalAmount = data.totalAmount || items.reduce((acc, item) => acc + (item.quantity * item.unitPrice), 0);

        return this.prisma.order.create({
            data: {
                brandId,
                staffId: userId,
                customerId: data.customerId,
                orderNumber: `ORD-${Date.now()}`,
                totalAmount,
                taxAmount: data.taxAmount || 0,
                discountAmount: data.discountAmount || 0,
                status: data.status || 'PENDING',
                items: {
                    create: items.map(item => ({
                        productId: item.productId,
                        productName: item.productName || 'Product',
                        sku: item.sku || 'SKU',
                        quantity: item.quantity,
                        unitPrice: item.unitPrice,
                        totalPrice: item.quantity * item.unitPrice
                    }))
                }
            },
            include: { items: true }
        });
    }
    async updateStatus(orderId: string, brandId: string, status: any) {
        return this.prisma.order.update({
            where: { id: orderId, brandId },
            data: { status }
        });
    }
}
