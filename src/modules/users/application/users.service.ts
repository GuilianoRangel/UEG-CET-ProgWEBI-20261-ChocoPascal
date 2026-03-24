import { Inject, Injectable } from '@nestjs/common';
import type { UsersRepositoryPort } from './ports/users.repository.port';
import { User } from '../domain/user';
import { Order } from '../../orders/domain/order';
import { UserNotFoundException } from '../domain/user-not-found.exception';
import { EmailAlreadyExistsException } from '../domain/email-already-exists.exception';

@Injectable()
export class UsersService {
  constructor(
    @Inject('UsersRepositoryPort')
    private readonly usersRepo: UsersRepositoryPort,
  ) {}

  async create(name: string, email: string): Promise<User> {
    if (!email) throw new EmailAlreadyExistsException(email);
    if (!name) throw new Error('Nome é obrigatório');
    const existing = await this.usersRepo.findByEmail(
      email.trim().toLowerCase(),
    );
    if (existing) throw new EmailAlreadyExistsException(email);

    const user = new User(null, name.trim(), email.trim().toLowerCase(), true);
    return this.usersRepo.create(user);
  }

  async findAll(): Promise<User[]> {
    return this.usersRepo.findAll();
  }

  async findById(id: number): Promise<User> {
    const user = await this.usersRepo.findById(id);
    if (!user) throw new UserNotFoundException(id);
    return user;
  }

  async deactivate(id: number): Promise<User> {
    const user = await this.usersRepo.findById(id);
    if (!user) throw new UserNotFoundException(id);

    user.isActive = false;
    return this.usersRepo.update(user);
  }

  async delete(id: number): Promise<User> {
    const user = await this.usersRepo.findById(id);
    if (!user) throw new UserNotFoundException(id);

    return this.usersRepo.delete(id);
  }

  async update(id: number, name?: string, email?: string): Promise<User> {
    const user = await this.usersRepo.findById(id);
    if (!user) throw new UserNotFoundException(id);

    if (email) {
      const normalizedEmail = email.trim().toLowerCase();
      const existing = await this.usersRepo.findByEmail(normalizedEmail);
      if (existing && existing.id !== id)
        throw new EmailAlreadyExistsException(email);
      user.email = normalizedEmail;
    }

    if (name) {
      user.name = name.trim();
    }

    return this.usersRepo.update(user);
  }

  async findByIdWithPendingOrders(
    id: number,
  ): Promise<{ user: User; orders: Order[] }> {
    const result = await this.usersRepo.findByIdWithPendingOrders(id);
    if (!result) throw new UserNotFoundException(id);
    return result;
  }
}
