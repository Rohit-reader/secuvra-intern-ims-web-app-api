import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    findAll(req: any): Promise<({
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
    create(req: any, body: CreateUserDto): Promise<{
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
