import { Inject, Injectable } from '@nestjs/common';
import type { OrdersRepositoryPort } from './ports/orders.repository.port';
import { Order } from '../domain/order';
import { OrderNotFoundException } from '../domain/order-not-found.exception';

@Injectable()
export class OrdersService {
  constructor(
    @Inject('OrdersRepositoryPort')
    private readonly ordersRepo: OrdersRepositoryPort,
  ) {}

  async create(
    userId: number,
    quantity: number,
    flavor: string,
    price: number,
  ): Promise<Order> {
    if (quantity < 1) {
      throw new Error('Quantidade deve ser maior que zero');
    }
    if (price < 0) {
      throw new Error('Preço não pode ser negativo');
    }
    const order = new Order(null, quantity, flavor, price, 'PENDENTE', userId);
    return this.ordersRepo.create(order);
  }

  async findByUserId(userId: number): Promise<Order[]> {
    return this.ordersRepo.findByUserId(userId);
  }

  async findById(id: number): Promise<Order> {
    const order = await this.ordersRepo.findById(id);
    if (!order) throw new OrderNotFoundException(id);
    return order;
  }

  async updateStatus(id: number, status: string): Promise<Order> {
    return this.ordersRepo.updateStatus(id, status);
  }
}
