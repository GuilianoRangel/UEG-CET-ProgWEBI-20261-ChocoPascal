/**
 * Excecao especifica para tentativa de divisao por zero.
 * Extende a classe nativa Error para que o Jest possa identificá-la
 * pelo tipo (instanceof) nos testes.
 */
export class DivisaoPorZeroError extends Error {
  constructor() {
    super('Divisao por zero nao e permitida');
    this.name = 'DivisaoPorZeroError';
    // Necessario para instanceof funcionar corretamente com TypeScript
    Object.setPrototypeOf(this, DivisaoPorZeroError.prototype);
  }
}
