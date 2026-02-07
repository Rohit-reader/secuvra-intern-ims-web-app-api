
import { IsString, IsEmail, IsOptional } from 'class-validator';

export class CreateCustomerDto {
    @IsString()
    fullName: string;

    @IsEmail()
    @IsOptional()
    email?: string;

    @IsString()
    @IsOptional()
    phoneNumber?: string;

    @IsString()
    @IsOptional()
    address?: string;
}
