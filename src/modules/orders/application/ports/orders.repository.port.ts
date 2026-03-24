import { Order } from '../../domain/order';

export interface OrdersRepositoryPort {
  create(order: Order): Promise<Order>;
  findById(id: number): Promise<Order | null>;
  findByUserId(userId: number): Promise<Order[]>;
  updateStatus(id: number, status: string): Promise<Order>;
}
