import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrdersController } from './presentation/orders.controller';
import { OrdersService } from './application/orders.service';
import { OrderOrmEntity } from './infrastructure/persistence/typeorm/order.orm-entity';
import { OrdersTypeOrmRepository } from './infrastructure/persistence/typeorm/orders.typeorm.repository';

@Module({
  imports: [TypeOrmModule.forFeature([OrderOrmEntity])],
  controllers: [OrdersController],
  providers: [
    OrdersService,
    {
      provide: 'OrdersRepositoryPort',
      useClass: OrdersTypeOrmRepository,
    },
  ],
})
export class OrdersModule {}
