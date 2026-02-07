import { CustomersService } from './customers.service';
import { CreateCustomerDto } from './dto/create-customer.dto';
export declare class CustomersController {
    private readonly customersService;
    constructor(customersService: CustomersService);
    findAll(req: any): Promise<{
        id: string;
        fullName: string;
        phoneNumber: string | null;
        email: string | null;
        address: string | null;
        brandId: string;
        createdAt: Date;
    }[]>;
    create(req: any, body: CreateCustomerDto): Promise<{
        id: string;
        fullName: string;
        phoneNumber: string | null;
        email: string | null;
        address: string | null;
        brandId: string;
        createdAt: Date;
    }>;
}
