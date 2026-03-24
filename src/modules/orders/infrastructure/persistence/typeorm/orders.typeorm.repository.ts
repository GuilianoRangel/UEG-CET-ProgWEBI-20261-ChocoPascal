import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrdersRepositoryPort } from '../../../application/ports/orders.repository.port';
import { Order } from '../../../domain/order';
import { OrderOrmEntity } from './order.orm-entity';

@Injectable()
export class OrdersTypeOrmRepository implements OrdersRepositoryPort {
  constructor(
    @InjectRepository(OrderOrmEntity)
    private readonly repo: Repository<OrderOrmEntity>,
  ) {}

  async create(order: Order): Promise<Order> {
    const orm = this.repo.create({
      quantity: order.quantity,
      flavor: order.flavor,
      price: order.price,
      status: order.status,
      userId: order.userId,
    });
    const saved = await this.repo.save(orm);
    return this.toDomain(saved);
  }

  async findById(id: number): Promise<Order | null> {
    const found = await this.repo.findOneBy({ id });
    return found ? this.toDomain(found) : null;
  }

  async findByUserId(userId: number): Promise<Order[]> {
    const items = await this.repo.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
    return items.map(this.toDomain);
  }

  async updateStatus(id: number, status: string): Promise<Order> {
    await this.repo.update({ id }, { status });
    const updated = await this.repo.findOneBy({ id });
    if (!updated) throw new Error('Order not found');
    return this.toDomain(updated);
  }

  private toDomain = (orm: OrderOrmEntity): Order => {
    return new Order(
      orm.id,
      orm.quantity,
      orm.flavor,
      Number(orm.price),
      orm.status,
      orm.userId,
      orm.createdAt,
    );
  };
}
