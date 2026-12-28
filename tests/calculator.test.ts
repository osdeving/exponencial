import assert from 'node:assert/strict';
import test from 'node:test';
import {
  calculate,
  decimalPreview,
  EXPRESSION_LIMIT,
  normalizeCalculator,
} from '../src/lib/calculator.ts';

test('calcula frações e decimais com sinal sem arredondamento intermediário', () => {
  assert.equal(calculate('0,1 + 0.2'), '3/10');
  assert.equal(calculate('−,75 ÷ .50'), '-3/2');
  assert.equal(calculate('(3/4 − 2/5) ÷ (7/3 + 1/2)'), '21/170');
  assert.equal(calculate('1/3 + 1/3 + 1/3'), '1');
  assert.equal(calculate('1/(-3) + 1/3'), '0');
  assert.equal(calculate('9007199254740993 - 9007199254740992'), '1');
});

test('respeita parênteses, prioridades, produtos e potências inteiras', () => {
  assert.equal(calculate('2(5−1)(3+1) − 4 × 7'), '4');
  assert.equal(calculate('7/2*4'), '14');
  assert.equal(calculate('2^3^2'), '512');
  assert.equal(calculate('-2^2'), '-4');
  assert.equal(calculate('(-2)²'), '4');
  assert.equal(calculate('(-2/3)^(-3)'), '-27/8');
  assert.equal(calculate('(5/6)^(2/2)'), '5/6');
  assert.equal(calculate('(-1)^0'), '1');
  assert.equal(calculate('0^5'), '0');
  assert.equal(calculate('2^256'), String(2n ** 256n));
});

test('raiz quadrada exata de inteiros e racionais reduzidos', () => {
  assert.equal(calculate('√0'), '0');
  assert.equal(calculate('√(2/8)'), '1/2');
  assert.equal(calculate('3√25 + sqrt(0.04)'), '76/5');
  assert.equal(calculate('raiz(2^200)'), String(2n ** 100n));
  assert.throws(() => calculate('√(-1)'), /real/);
  assert.throws(() => calculate('√2'), /irracional/);
  assert.throws(() => calculate('√(1/7)'), /irracional/);
});

test('recusa operações indefinidas e cálculos além dos limites', () => {
  for (const source of ['2/0', '0/0', '1/(1−1)', '0^-1']) {
    assert.throws(() => calculate(source), /zero/);
  }
  assert.throws(() => calculate('0^0'), /definido/);
  assert.throws(() => calculate('2^(1/2)'), /inteiro/);
  assert.throws(() => calculate('2^257'), /expoente/i);
  assert.throws(() => calculate('2^-257'), /expoente/i);
  assert.throws(() => calculate('9'.repeat(EXPRESSION_LIMIT + 1)), /longa/);
  assert.throws(() => calculate('(3^255)^255'), /grande/);
  assert.throws(() => calculate('9'.repeat(221)), /grande/);
});

test('recusa entradas ambíguas, incompletas ou fora da gramática', () => {
  for (const source of ['', ' ', '3..1', '1,2.3', '2 3', '1+', '()', ')1(', '2(1+', '(2+3',
    '2**4', '3÷÷2', '1e5', '3/√', 'NaN', 'alert(1)', '1+1;window', '1=1']) {
    assert.throws(() => calculate(source), source);
  }
});

test('mostra sinal de aproximação somente para casas decimais descartadas', () => {
  assert.equal(decimalPreview('4'), '');
  assert.equal(decimalPreview('7/20'), '= 0,35');
  assert.equal(decimalPreview('-1/3'), '≈ −0,333333');
  assert.equal(decimalPreview('2/3'), '≈ 0,666667');
  assert.equal(decimalPreview('9999999/10000000'), '≈ 1');
  assert.equal(decimalPreview('1/1000000000'), '');
});

test('mantém resultado, memória e edição ao reabrir sem confiar em estado inválido', () => {
  const state = { expression: '3/4+1/4', answer: '1', submitted: true };
  assert.deepEqual(normalizeCalculator(JSON.parse(JSON.stringify(state))), state);
  assert.deepEqual(normalizeCalculator(null), { expression: '', answer: '', submitted: false });
  assert.deepEqual(normalizeCalculator({ ...state, expression: '3+' }), {
    expression: '3+', answer: '1', submitted: false,
  });
  assert.deepEqual(normalizeCalculator({ ...state, answer: '1/0' }), {
    expression: state.expression, answer: '', submitted: false,
  });
  assert.equal(normalizeCalculator({ ...state, answer: '2' }).submitted, false);
  assert.equal(normalizeCalculator({ ...state, expression: '9'.repeat(241) }).expression, '');
});

test('todo resultado pode ser reutilizado sem passar por decimal', () => {
  for (let n = -12; n <= 12; n++) {
    for (let d = 1; d <= 23; d++) {
      const result = calculate(`${n} / ${d}`);
      assert.equal(calculate(`(${result}) × ${d}`), String(n));
    }
  }
});
