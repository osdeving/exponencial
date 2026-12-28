import React, { useLayoutEffect, useRef, useState } from 'react';
import { Delete, NotebookPen } from 'lucide-react';
import { usePersistentState } from '../../app/usePersistentState';
import {
  calculate,
  decimalPreview,
  EXPRESSION_LIMIT,
  normalizeCalculator,
} from '../../lib/calculator';
import './Calculator.css';

interface CalculatorProps {
  storageKey: string;
  onInsert: (value: string) => void;
  answerMode?: boolean;
  replace?: boolean;
}

const keys = [
  'C', '(', ')', '⌫', '÷',
  '7', '8', '9', '√', '×',
  '4', '5', '6', '²', '−',
  '1', '2', '3', '^', '+',
  '0', ',', 'Ans', '=',
];

const names: Record<string, string> = {
  C: 'Limpar expressão',
  '(': 'Abrir parênteses',
  ')': 'Fechar parênteses',
  '⌫': 'Apagar à esquerda',
  '÷': 'Dividir',
  '√': 'Raiz quadrada exata',
  '×': 'Multiplicar',
  '²': 'Elevar ao quadrado',
  '−': 'Subtrair',
  '^': 'Elevar à potência',
  '+': 'Somar',
  ',': 'Vírgula decimal',
  Ans: 'Usar último resultado',
  '=': 'Calcular',
};

export function Calculator(props: CalculatorProps) {
  return <CalculatorPanel key={props.storageKey} {...props} />;
}

function CalculatorPanel({ storageKey, onInsert, answerMode, replace }: CalculatorProps) {
  const [{ expression, answer, submitted }, setValue] = usePersistentState({
    key: storageKey,
    normalize: normalizeCalculator,
  });
  const [error, setError] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const cursor = useRef<number | null>(null);

  useLayoutEffect(() => {
    const field = input.current;
    if (field && cursor.current !== null) {
      field.setSelectionRange(cursor.current, cursor.current);
      if (cursor.current === field.value.length) field.scrollLeft = field.scrollWidth;
      cursor.current = null;
    }
  });

  function edit(value: string, position: number | null = null) {
    if (value.length > EXPRESSION_LIMIT) {
      setError('Expressão muito longa.');
      return;
    }
    cursor.current = position;
    setError('');
    setValue({ expression: value, submitted: false, answer });
  }

  function evaluate() {
    try {
      setValue({ expression, submitted: true, answer: calculate(expression) });
      setError('');
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Confira a expressão.');
    }
  }

  function press(key: string) {
    if (key === '=') return evaluate();
    if (key === 'C') return edit('', 0);
    const field = input.current;
    let from = field?.selectionStart ?? expression.length;
    const to = field?.selectionEnd ?? expression.length;
    const previous = answer.includes('/') || answer.startsWith('-') ? `(${answer})` : answer;
    if (submitted && key !== '⌫') {
      const next = key === '√' ? `√(${answer})`
        : key === 'Ans' ? previous
        : '÷×−+^²'.includes(key) ? previous + key
        : key;
      return edit(next, next.length);
    }
    let insert = key;
    if (key === '⌫') {
      if (from === to) from = Math.max(0, from - 1);
      insert = '';
    } else if (key === 'Ans') {
      insert = (from > 0 && /[\d)²]/.test(expression[from - 1]) ? '×' : '') + previous;
    } else if (from !== to && (key === '√' || key === '²')) {
      const selected = expression.slice(from, to);
      insert = key === '√' ? `√(${selected})` : `(${selected})²`;
    }
    edit(expression.slice(0, from) + insert + expression.slice(to), from + insert.length);
  }

  const result = submitted && !error ? answer : '';
  const label = replace ? 'Substituir resposta pelo resultado' : answerMode ? 'Inserir resultado na resposta' : 'Inserir resultado no rascunho';
  return (
    <div className="study-calculator" role="group" aria-label="Calculadora">
      <div className="study-calculator__screen">
        <div className="study-calculator__values">
          <input
            ref={input}
            type="text"
            aria-label="Expressão da calculadora"
            inputMode="decimal"
            placeholder="0"
            spellCheck={false}
            autoComplete="off"
            value={expression}
            onChange={event => edit(event.target.value)}
            onKeyDown={event => {
              if (event.key === 'Enter' || event.key === '=') {
                event.preventDefault();
                evaluate();
              }
            }}
          />
          <output aria-label="Resultado da calculadora" aria-live="polite">
            {error ? <span className="study-calculator__error">{error}</span> : result ? (
              <>
                <span className="study-calculator__exact" tabIndex={0}>{result}</span>
                {result.length <= 10 && <small>{decimalPreview(result)}</small>}
              </>
            ) : <small>Resultado</small>}
          </output>
        </div>
        <button
          type="button"
          className="study-calculator__insert"
          disabled={!result}
          title={label}
          aria-label={label}
          onClick={() => onInsert(result)}
        >
          <NotebookPen size={17} aria-hidden="true" />
          {replace ? 'Substituir' : 'Inserir'}
        </button>
      </div>
      <div className="study-calculator__keys">
        {keys.map(key => (
          <button
            key={key}
            type="button"
            data-key={key}
            aria-label={names[key] ?? key}
            title={key === 'Ans' && answer ? `Último resultado: ${answer}` : names[key]}
            disabled={key === 'Ans' && !answer}
            onMouseDown={event => event.preventDefault()}
            onClick={() => press(key)}
          >
            {key === '⌫' ? <Delete size={19} aria-hidden="true" />
              : key === '^' ? 'xʸ' : key === '²' ? 'x²' : key}
          </button>
        ))}
      </div>
    </div>
  );
}
