import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { PrismaService } from './prisma/prisma.service';
import { PrismaModule } from './prisma/prisma.module';
import { BrandsModule } from './brands/brands.module';
import { ProductsModule } from './products/products.module';
import { WarehousesModule } from './warehouses/warehouses.module';
import { StocksModule } from './stocks/stocks.module';
import { CustomersModule } from './customers/customers.module';
import { OrdersModule } from './orders/orders.module';
import { AuditModule } from './audit/audit.module';
import { FinanceModule } from './finance/finance.module';

@Module({
  imports: [AuthModule, UsersModule, PrismaModule, BrandsModule, ProductsModule, WarehousesModule, StocksModule, CustomersModule, OrdersModule, AuditModule, FinanceModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
