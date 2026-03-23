import { DivisaoPorZeroError } from './divisao-por-zero.error';

/**
 * Classe Calculadora
 * Demonstracao de classe simples para aprendizado de testes unitarios
 */
export class Calculadora {
  /**
   * Soma dois numeros
   */
  somar(a: number, b: number): number {
    return a + b;
  }

  /**
   * Subtrai o segundo numero do primeiro
   */
  subtrair(a: number, b: number): number {
    return a - b;
  }

  /**
   * Multiplica dois numeros
   */
  multiplicar(a: number, b: number): number {
    return a * b;
  }

  /**
   * Divide o primeiro numero pelo segundo
   * Lanca erro se o divisor for zero
   */
  dividir(a: number, b: number): number {
    if (b === 0) {
      throw new DivisaoPorZeroError();
    }
    return a / b;
  }

  /**
   * Verifica se um numero e par
   */
  ehPar(n: number): boolean {
    return n % 2 === 0;
  }

  /**
   * Calcula o fatorial de um numero (n >= 0)
   * Lanca erro para numeros negativos
   */
  fatorial(n: number): number {
    if (n < 0) {
      throw new Error('Fatorial nao e definido para numeros negativos');
    }
    if (n === 0 || n === 1) return 1;
    return n * this.fatorial(n - 1);
  }
}
