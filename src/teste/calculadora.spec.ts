import { Calculadora } from './calculadora';
import { DivisaoPorZeroError } from './divisao-por-zero.error';

/**
 * Testes unitários da classe Calculadora
 *
 * Estrutura de um teste com Jest:
 *   describe() → agrupa testes de um mesmo contexto
 *   it() / test() → define um caso de teste individual
 *   expect() → faz assercoes sobre o resultado
 */
describe('Calculadora', () => {
  let calc: Calculadora;

  // beforeEach roda antes de CADA teste — cria uma instancia limpa
  beforeEach(() => {
    calc = new Calculadora();
  });

  // ─── somar ────────────────────────────────────────────────────────────────
  describe('somar()', () => {
    it('deve somar dois numeros positivos', () => {
      expect(calc.somar(2, 3)).toBe(5);
    });

    it('deve somar numero positivo com negativo', () => {
      expect(calc.somar(10, -4)).toBe(6);
    });

    it('deve retornar zero quando ambos os valores sao zero', () => {
      expect(calc.somar(0, 0)).toBe(0);
    });
  });

  // ─── subtrair ─────────────────────────────────────────────────────────────
  describe('subtrair()', () => {
    it('deve subtrair dois numeros positivos', () => {
      expect(calc.subtrair(10, 3)).toBe(7);
    });

    it('deve retornar negativo quando o subtraendo e maior', () => {
      expect(calc.subtrair(3, 10)).toBe(-7);
    });
  });

  // ─── multiplicar ──────────────────────────────────────────────────────────
  describe('multiplicar()', () => {
    it('deve multiplicar dois numeros positivos', () => {
      expect(calc.multiplicar(3, 4)).toBe(12);
    });

    it('deve retornar zero ao multiplicar por zero', () => {
      expect(calc.multiplicar(100, 0)).toBe(0);
    });

    it('deve retornar positivo ao multiplicar dois negativos', () => {
      expect(calc.multiplicar(-3, -5)).toBe(15);
    });
  });

  // ─── dividir ──────────────────────────────────────────────────────────────
  describe('dividir()', () => {
    it('deve dividir dois numeros positivos corretamente', () => {
      expect(calc.dividir(10, 2)).toBe(5);
    });

    it('deve retornar valor decimal', () => {
      expect(calc.dividir(7, 2)).toBe(3.5);
    });

    it('deve lancar DivisaoPorZeroError ao dividir por zero', () => {
      // Verifica pelo TIPO da excecao — mais robusto que verificar apenas a mensagem
      expect(() => calc.dividir(10, 0)).toThrow(DivisaoPorZeroError);
    });

    it('deve incluir a mensagem correta na excecao', () => {
      // Verifica a mensagem da excecao especifica
      expect(() => calc.dividir(10, 0)).toThrow(
        'Divisao por zero nao e permitida',
      );
    });
  });

  // ─── ehPar ────────────────────────────────────────────────────────────────
  describe('ehPar()', () => {
    it('deve retornar true para numero par', () => {
      expect(calc.ehPar(4)).toBe(true);
    });

    it('deve retornar false para numero impar', () => {
      expect(calc.ehPar(7)).toBe(false);
    });

    it('deve considerar zero como par', () => {
      expect(calc.ehPar(0)).toBe(true);
    });
  });

  // ─── fatorial ─────────────────────────────────────────────────────────────
  describe('fatorial()', () => {
    it('deve retornar 1 para fatorial de 0', () => {
      expect(calc.fatorial(0)).toBe(1);
    });

    it('deve retornar 1 para fatorial de 1', () => {
      expect(calc.fatorial(1)).toBe(1);
    });

    it('deve calcular fatorial de 5 corretamente', () => {
      expect(calc.fatorial(5)).toBe(120); // 5! = 5×4×3×2×1 = 120
    });

    it('deve lancar erro para numero negativo', () => {
      expect(() => calc.fatorial(-1)).toThrow(
        'Fatorial nao e definido para numeros negativos',
      );
    });
  });
});
