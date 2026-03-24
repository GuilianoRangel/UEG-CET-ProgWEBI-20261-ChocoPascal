import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam } from '@nestjs/swagger';
import { OrdersService } from '../application/orders.service';
import { CreateOrderDto } from './dto/create-order.dto';

@ApiTags('Orders')
@Controller('users/:userId/orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @ApiParam({ name: 'userId', example: 1 })
  @ApiOperation({ summary: 'Cria um pedido para um usuário' })
  create(@Param('userId') userId: string, @Body() dto: CreateOrderDto) {
    return this.ordersService.create(
      Number(userId),
      dto.quantity,
      dto.flavor,
      dto.price,
    );
  }

  @Get()
  @ApiParam({ name: 'userId', example: 1 })
  @ApiOperation({ summary: 'Lista pedidos de um usuário' })
  findByUserId(@Param('userId') userId: string) {
    return this.ordersService.findByUserId(Number(userId));
  }
}
