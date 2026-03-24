export class Order {
  constructor(
    public readonly id: number | null,
    public quantity: number,
    public flavor: string,
    public price: number,
    public status: string,
    public userId: number,
    public readonly createdAt?: Date,
  ) {}
}
