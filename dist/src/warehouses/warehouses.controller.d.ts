import { WarehousesService } from './warehouses.service';
import { CreateWarehouseDto } from './dto/create-warehouse.dto';
export declare class WarehousesController {
    private readonly warehousesService;
    constructor(warehousesService: WarehousesService);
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
    create(req: any, body: CreateWarehouseDto): Promise<{
        id: string;
        name: string;
        location: string | null;
        brandId: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
