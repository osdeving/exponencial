export const EXPRESSION_LIMIT = 240;
const RESULT_LIMIT = 220;
const MAX_EXPONENT = 256n;
const MAX_MAGNITUDE = 1n << 1536n;

type Fraction = { n: bigint; d: bigint };
export type CalculatorState = {
  expression: string;
  answer: string;
  submitted: boolean;
};

const invalid = 'Confira a expressão.';
const tooLarge = 'Resultado muito grande.';
const abs = (n: bigint) => (n < 0n ? -n : n);

function fraction(n: bigint, d = 1n): Fraction {
  if (d === 0n) throw new Error('Divisão por zero.');
  if (d < 0n) return fraction(-n, -d);
  let a = abs(n), b = d;
  while (b !== 0n) [a, b] = [b, a % b];
  n /= a;
  d /= a;
  if (abs(n) >= MAX_MAGNITUDE || d >= MAX_MAGNITUDE) throw new Error(tooLarge);
  return { n, d };
}

function multiply(a: Fraction, b: Fraction) {
  return fraction(a.n * b.n, a.d * b.d);
}

function power(a: Fraction, b: Fraction) {
  if (b.d !== 1n) throw new Error('Use expoente inteiro.');
  if (abs(b.n) > MAX_EXPONENT) throw new Error('Expoente fora de ±256.');
  if (a.n === 0n && b.n === 0n) throw new Error('0⁰ não está definido.');
  let base = b.n < 0n ? fraction(a.d, a.n) : a;
  let result = fraction(1n);
  for (let k = abs(b.n); k > 0n; k /= 2n) {
    if (k % 2n) result = multiply(result, base);
    if (k > 1n) base = multiply(base, base);
  }
  return result;
}

// Um racional reduzido tem raiz racional se os dois termos forem quadrados.
function exactRoot(n: bigint) {
  if (n < 0n) throw new Error('Raiz sem valor real.');
  if (n < 2n) return n;
  let x = 1n << BigInt(Math.ceil(n.toString(2).length / 2));
  while (true) {
    const next = (x + n / x) / 2n;
    if (next >= x) break;
    x = next;
  }
  if (x * x !== n) throw new Error('A raiz é irracional.');
  return x;
}

function parse(expression: string): Fraction {
  if (expression.length > EXPRESSION_LIMIT) throw new Error('Expressão muito longa.');
  if (!expression.trim()) throw new Error('Digite uma expressão.');
  const tokens = expression.toLowerCase()
    .replace(/sqrt|raiz/g, '√')
    .replace(/[×·x]/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/,/g, '.')
    .match(/\d+(?:\.\d+)?|\.\d+|[^\s]/g) ?? [];
  let pos = 0;

  function primary(): Fraction {
    const token = tokens[pos++];
    if (token === '(') {
      const inner = sum();
      if (tokens[pos++] !== ')') throw new Error('Falta fechar parênteses.');
      return inner;
    }
    if (token === '√') {
      const value = primary();
      return fraction(exactRoot(value.n), exactRoot(value.d));
    }
    if (!token || !/^[\d.]/.test(token) || token === '.') throw new Error(invalid);
    const decimals = token.split('.')[1]?.length ?? 0;
    return fraction(BigInt(token.replace('.', '')), 10n ** BigInt(decimals));
  }

  // Potências se agrupam à direita. O sinal em -2^2 se aplica a 2^2.
  function factor(): Fraction {
    const sign = tokens[pos];
    if (sign === '-' || sign === '+') {
      pos++;
      const x = factor();
      return sign === '-' ? { n: -x.n, d: x.d } : x;
    }
    let x = primary();
    while (tokens[pos] === '²') {
      pos++;
      x = multiply(x, x);
    }
    if (tokens[pos] !== '^') return x;
    pos++;
    return power(x, factor());
  }

  function product() {
    let x = factor();
    while (pos < tokens.length) {
      const token = tokens[pos];
      const implicit = token === '(' || token === '√'
        || (tokens[pos - 1] === ')' && /^\d/.test(token));
      if (!implicit && token !== '/' && token !== '*') break;
      if (!implicit) pos++;
      const y = factor();
      x = multiply(x, token === '/' ? fraction(y.d, y.n) : y);
    }
    return x;
  }

  function sum() {
    let x = product();
    while (tokens[pos] === '+' || tokens[pos] === '-') {
      const sign = tokens[pos++] === '+' ? 1n : -1n;
      const y = product();
      x = fraction(x.n * y.d + sign * y.n * x.d, x.d * y.d);
    }
    return x;
  }

  const result = sum();
  if (pos !== tokens.length) throw new Error(invalid);
  return result;
}

export function calculate(expression: string) {
  const { n, d } = parse(expression);
  const exact = d === 1n ? String(n) : `${n}/${d}`;
  if (exact.length > RESULT_LIMIT) throw new Error(tooLarge);
  return exact;
}

// A forma decimal é só uma segunda leitura. A próxima conta usa a fração.
export function decimalPreview(answer: string) {
  if (!answer.includes('/')) return '';
  const [n, d] = answer.split('/').map(BigInt);
  const scale = 1000000n;
  const scaled = abs(n) * scale;
  const rounded = (scaled + d / 2n) / d;
  if (!rounded || rounded >= scale * scale) return '';
  const digits = String(rounded % scale).padStart(6, '0').replace(/0+$/, '');
  const whole = rounded / scale;
  return `${scaled % d === 0n ? '=' : '≈'} ${n < 0n ? '−' : ''}${whole}${digits ? ',' + digits : ''}`;
}

export function normalizeCalculator(raw: unknown): CalculatorState {
  const saved = (raw ?? {}) as Partial<CalculatorState>;
  const expression = typeof saved.expression === 'string' && saved.expression.length <= EXPRESSION_LIMIT
    ? saved.expression : '';
  const answer = typeof saved.answer === 'string' && saved.answer.length <= RESULT_LIMIT
    && /^-?\d+(?:\/[1-9]\d*)?$/.test(saved.answer) ? saved.answer : '';
  let submitted = false;
  if (saved.submitted === true && answer) {
    try {
      submitted = calculate(expression) === answer;
    } catch {
      // Mantém a edição em andamento, sem exibir um resultado incompatível.
    }
  }
  return { expression, answer, submitted };
}
