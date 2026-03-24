export class OrderNotFoundException extends Error {
  constructor(id: number) {
    super(`Pedido ${id} não encontrado`);
  }
}
