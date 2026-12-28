export type Selection = { text: string; start: number; end: number };

// Aplica a tecla à seleção. Os índices de seleção do textarea usam unidades UTF-16.
export function typeMath({ text, start, end }: Selection, key: string): Selection {
  const before = text.slice(0, start);
  const selected = text.slice(start, end);
  const after = text.slice(end);
  const previous = Array.from(before).at(-1)?.length ?? 0;
  const next = Array.from(after)[0]?.length ?? 0;
  const caret = (value: string, pos: number) => ({text: value, start: pos, end: pos});
  if (!selected && key === '→' && after.startsWith(')/(')) return caret(text, start + 3);
  if (!selected && key === '←' && before.endsWith(')/(')) return caret(text, start - 3);
  if (key === '←') return caret(text, selected ? start : start - previous);
  if (key === '→') return caret(text, selected ? end : end + next);
  if (key === '⌫') return selected
    ? caret(before + after, start)
    : caret(text.slice(0, start - previous) + after, start - previous);
  if (key === 'a/b') {
    const left = selected ? '(' + selected + ')' : '';
    const content = selected ? left + '/()' : '()/()';
    return caret(before + content + after, start + (selected ? content.length - 1 : 1));
  }
  const pair: Record<string,string[]> = {
    '√': ['√(', ')'], '|x|': ['|','|'], 'xⁿ': [selected ? '(' + selected + ')^(' : '^(', ')'],
    '( )': ['(', ')'], '[ ]': ['[', ']'], '{ }': ['{', '}'], 'log': ['log(', ')'],
  };
  if (Object.hasOwn(pair,key)) {
    const [a,b] = pair[key];
    const body = key === 'xⁿ' ? '' : selected;
    return caret(before + a + body + b + after, start + a.length + (body ? body.length + b.length : 0));
  }
  const symbol = key === 'x²' ? (selected ? '('+selected+')²' : '²')
    : key === 'Espaço' ? ' ' : key === '↵' ? '\n' : key;
  return caret(before + symbol + after, start + symbol.length);
}
