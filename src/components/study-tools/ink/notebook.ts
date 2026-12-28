export const colors = [
  { name: 'preta', hex: '#141414' }, { name: 'azul', hex: '#174ec6' },
  { name: 'vermelha', hex: '#c22043' }, { name: 'verde', hex: '#087958' },
  { name: 'violeta', hex: '#823bc3' }, { name: 'amarela', hex: '#ffcf14' },
];
export const paperLabels = { dots: 'Pontilhado', grid: 'Quadriculado', lines: 'Pautado', blank: 'Liso' };
export type Paper = keyof typeof paperLabels;
export type Tool = 'pen' | 'highlighter' | 'eraser' | 'ruler' | 'select' | 'pan';
export type Point = [x: number, y: number, radius: number];
export type Stroke = { pen: number; points: Point[]; highlighter?: boolean };
export type Sheet = { width: number; height: number; paper: Paper; strokes: Stroke[] };
export type History = { past: Sheet[]; sheet: Sheet; future: Sheet[] };
export type Notebook = { pages: History[]; page: number };

export function blank(paper: Paper = 'dots'): History {
  return { past: [], sheet: { width: 640, height: 1152, strokes: [], paper }, future: [] };
}

export function change(h: History, sheet: Sheet): History {
  return { past: [...h.past.slice(-59), h.sheet], sheet, future: [] };
}

export function undo(h: History): History {
  return h.past.length ? {
    past: h.past.slice(0,-1), sheet: h.past.at(-1)!, future: [h.sheet, ...h.future],
  } : h;
}

export function redo(h: History): History {
  return h.future.length ? {
    past: [...h.past, h.sheet], sheet: h.future[0], future: h.future.slice(1),
  } : h;
}

export function isCleared(h: History) {
  return !h.sheet.strokes.length && !!h.past.at(-1)?.strokes.length;
}

// v1 armazenava uma só folha com as dimensões da área de desenho do aparelho.
function readSheet(s: Sheet): Sheet {
  if (!(Number.isFinite(s?.width) && s.width > 0 && Number.isFinite(s.height) && s.height > 0 &&
    Array.isArray(s.strokes) && s.strokes.every(stroke =>
      Number.isInteger(stroke?.pen) && colors[stroke.pen] && Array.isArray(stroke.points) &&
      stroke.points.length && stroke.points.every(p => Array.isArray(p) &&
      p.length === 3 && p.every(Number.isFinite) && p[2] > 0)))) throw new Error('Folha inválida');
  return { ...s, paper: Object.hasOwn(paperLabels, s.paper) ? s.paper : 'dots' };
}

export function decode(raw: string | null): Notebook {
  if (raw === null) return { pages: [blank()], page: 0 };
  const data = JSON.parse(raw);
  const entries = data?.version === 1 ? [data] : data?.version === 2 && data.pages;
  if (!Array.isArray(entries) || !entries.length) throw new Error('Caderno inválido');
  const pages = entries.map(entry => {
    const cleared = entry?.cleared ? readSheet(entry.cleared) : null;
    const sheet = cleared && !entry.sheet ? { ...cleared, strokes: [] } : readSheet(entry.sheet);
    return { past: cleared ? [cleared] : [], sheet, future: [] };
  });
  const page = Number.isInteger(data.page) && pages[data.page] ? data.page : 0;
  return { pages, page };
}

// O histórico de edição fica na memória. Só a última limpeza precisa sobreviver ao fechamento.
export function encode(book: Notebook) {
  return JSON.stringify({
    version: 2, page: book.page,
    pages: book.pages.map(h => ({ sheet: h.sheet, cleared: isCleared(h) ? h.past.at(-1) : undefined })),
  });
}
