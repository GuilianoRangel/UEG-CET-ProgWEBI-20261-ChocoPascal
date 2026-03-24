import { Test, TestingModule } from '@nestjs/testing';
import { OrdersService } from './orders.service';
import { Order } from '../domain/order';
import { OrderNotFoundException } from '../domain/order-not-found.exception';

describe('OrdersService', () => {
  let service: OrdersService;
  let mockRepo: {
    create: jest.Mock;
    findByUserId: jest.Mock;
    findById: jest.Mock;
    updateStatus: jest.Mock;
  };

  beforeEach(async () => {
    mockRepo = {
      create: jest.fn(),
      findByUserId: jest.fn(),
      findById: jest.fn(),
      updateStatus: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        OrdersService,
        {
          provide: 'OrdersRepositoryPort',
          useValue: mockRepo,
        },
      ],
    }).compile();

    service = module.get<OrdersService>(OrdersService);
  });

  describe('create', () => {
    it('should create an order with valid data', async () => {
      const order = new Order(1, 10, 'Chocolate', 100, 'PENDENTE', 1);
      mockRepo.create.mockResolvedValue(order);

      const result = await service.create(1, 10, 'Chocolate', 100);

      expect(mockRepo.create).toHaveBeenCalledWith(
        new Order(null, 10, 'Chocolate', 100, 'PENDENTE', 1),
      );
      expect(result).toEqual(order);
    });

    it('should throw error for quantity less than 1', async () => {
      await expect(service.create(1, 0, 'Chocolate', 100)).rejects.toThrow(
        'Quantidade deve ser maior que zero',
      );
    });

    it('should throw error for negative quantity', async () => {
      await expect(service.create(1, -5, 'Chocolate', 100)).rejects.toThrow(
        'Quantidade deve ser maior que zero',
      );
    });

    it('should throw error for negative price', async () => {
      await expect(service.create(1, 10, 'Chocolate', -50)).rejects.toThrow(
        'Preço não pode ser negativo',
      );
    });
  });

  describe('findByUserId', () => {
    it('should return orders for a user', async () => {
      const orders = [
        new Order(1, 10, 'Chocolate', 100, 'PENDENTE', 1),
        new Order(2, 5, 'Chocolate branco', 50, 'PENDENTE', 1),
      ];
      mockRepo.findByUserId.mockResolvedValue(orders);

      const result = await service.findByUserId(1);

      expect(mockRepo.findByUserId).toHaveBeenCalledWith(1);
      expect(result).toEqual(orders);
    });

    it('should return empty array when user has no orders', async () => {
      mockRepo.findByUserId.mockResolvedValue([]);

      const result = await service.findByUserId(1);

      expect(mockRepo.findByUserId).toHaveBeenCalledWith(1);
      expect(result).toEqual([]);
    });
  });

  describe('findById', () => {
    it('should return order when found', async () => {
      const order = new Order(1, 10, 'Chocolate', 100, 'PENDENTE', 1);
      mockRepo.findById.mockResolvedValue(order);

      const result = await service.findById(1);

      expect(mockRepo.findById).toHaveBeenCalledWith(1);
      expect(result).toEqual(order);
    });

    it('should throw OrderNotFoundException when order not found', async () => {
      mockRepo.findById.mockResolvedValue(null);

      await expect(service.findById(999)).rejects.toThrow(
        OrderNotFoundException,
      );
    });
  });

  describe('updateStatus', () => {
    it('should update order status', async () => {
      const order = new Order(1, 10, 'Chocolate', 100, 'PENDENTE', 1);
      const updatedOrder = new Order(1, 10, 'Chocolate', 100, 'CONFIRMADO', 1);
      mockRepo.updateStatus.mockResolvedValue(updatedOrder);

      const result = await service.updateStatus(1, 'CONFIRMADO');

      expect(mockRepo.updateStatus).toHaveBeenCalledWith(1, 'CONFIRMADO');
      expect(result).toEqual(updatedOrder);
    });
  });
});
