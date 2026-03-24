import { User } from '../../domain/user';
import { Order } from '../../../orders/domain/order';

export interface UsersRepositoryPort {
  create(user: User): Promise<User>;
  findById(id: number): Promise<User | null>;
  findAll(): Promise<User[]>;
  findByEmail(email: string): Promise<User | null>;
  update(user: User): Promise<User>;
  delete(id: number): Promise<User>;
  findByIdWithPendingOrders(
    id: number,
  ): Promise<{ user: User; orders: Order[] } | null>;
}
