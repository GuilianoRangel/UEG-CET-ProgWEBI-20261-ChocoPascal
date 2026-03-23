# Testes Unitários — Pasta `teste`

## Objetivo

Esta pasta contém exemplos didáticos de **testes unitários com Jest** em TypeScript, criados para demonstrar os conceitos fundamentais de testes unitários em um projeto NestJS.

### Arquivos

| Arquivo | Descrição |
|---|---|
| `calculadora.ts` | Classe `Calculadora` com 6 métodos (somar, subtrair, multiplicar, dividir, ehPar, fatorial) |
| `divisao-por-zero.error.ts` | Exceção personalizada `DivisaoPorZeroError` lançada ao dividir por zero |
| `calculadora.spec.ts` | 19 casos de teste cobrindo todos os métodos, incluindo cenários de erro |

## Como executar os testes

### Rodar apenas os testes desta pasta

```bash
npx jest src/teste/calculadora.spec.ts --verbose
```

### Rodar com relatório de cobertura

```bash
npx jest src/teste/calculadora.spec.ts --verbose --coverage
```

### Rodar todos os testes do projeto

```bash
npm test
```

## Conceitos demonstrados

- **`describe()`** — agrupa testes de um mesmo contexto
- **`it()` / `test()`** — define cada caso de teste individual
- **`beforeEach()`** — executa código antes de cada teste (ex.: criar instância limpa)
- **`expect().toBe()`** — valida resultado esperado
- **`expect(() => ...).toThrow(ExcecaoClass)`** — valida exceção pelo **tipo** (mais robusto)
- **`expect(() => ...).toThrow('mensagem')`** — valida exceção pela mensagem
- **Exceção personalizada** — classe `DivisaoPorZeroError extends Error` para tratamento específico de erros
