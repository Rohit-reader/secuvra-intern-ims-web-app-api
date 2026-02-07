
import { IsString, IsEmail, IsEnum, IsOptional } from 'class-validator';

export class CreateUserDto {
    @IsEmail()
    email: string;

    @IsString()
    fullName: string;

    @IsString()
    password: string;

    @IsEnum(['SUPER_ADMIN', 'BRAND_ADMIN', 'WAREHOUSE_MANAGER', 'FINANCE_MANAGER', 'SALES_PERSON'])
    @IsOptional()
    role?: string;
}
