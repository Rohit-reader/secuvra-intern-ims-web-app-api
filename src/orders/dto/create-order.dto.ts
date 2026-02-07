
import { IsString, IsNumber, IsOptional, IsArray } from 'class-validator';

export class CreateOrderDto {
    @IsString()
    customerId: string;

    @IsNumber()
    totalAmount: number;

    @IsArray()
    @IsOptional()
    items?: any[];

    @IsString()
    @IsOptional()
    status?: string;
}
