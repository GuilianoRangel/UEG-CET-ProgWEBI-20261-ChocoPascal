import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { UserOrmEntity } from '../../../../users/infrastructure/persistence/typeorm/user.orm-entity';

@Entity('orders')
export class OrderOrmEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  quantity: number;

  @Column({ length: 80 })
  flavor: string;

  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @Column({ length: 20, default: 'PENDENTE' })
  status: string;

  @Column()
  userId: number;

  @ManyToOne(() => UserOrmEntity, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: UserOrmEntity;

  @CreateDateColumn()
  createdAt: Date;
}
