import { memo, useRef, useState, type PointerEvent } from 'react';
import { Eraser, PenLine, Redo2, Trash2, Undo2 } from 'lucide-react';
import './InkPad.css';

const pens = [
  { name: 'preta', color: '#141414' },
  { name: 'azul', color: '#174ec6' },
  { name: 'vermelha', color: '#c22043' },
];
type Point = [x: number, y: number, radius: number];
type Stroke = { pen: number; points: Point[] };
type Sheet = { width: number; height: number; strokes: Stroke[] };
type History = { past: Sheet[]; sheet: Sheet; future: Sheet[] };
type Gesture = {
  pointer: number;
  kind: string;
  erasing: boolean;
  stroke: Stroke;
  sheet: Sheet;
  last?: Point;
};

const blank: Sheet = { width: 0, height: 0, strokes: [] };
const round = (n: number) => Math.round(n * 100) / 100;

function valid(sheet: Sheet) {
  return Number.isFinite(sheet?.width) && sheet.width > 0 &&
    Number.isFinite(sheet.height) && sheet.height > 0 &&
    Array.isArray(sheet.strokes) && sheet.strokes.every(s =>
      Number.isInteger(s?.pen) && pens[s.pen] && Array.isArray(s.points) &&
      s.points.length && s.points.every(p => Array.isArray(p) &&
        p.length === 3 && p.every(Number.isFinite) && p[2] > 0));
}

function load(storageKey: string) {
  const initial: History = { past: [], sheet: blank, future: [] };
  try {
    const raw = localStorage.getItem(storageKey);
    if (raw) {
      const value = JSON.parse(raw);
      if (value?.version !== 1) throw new Error();
      if (valid(value.cleared)) initial.past = [value.cleared];
      else if (valid(value.sheet)) initial.sheet = value.sheet;
      else throw new Error();
    }
    return { ...initial, unavailable: false };
  } catch {
    return { ...initial, unavailable: true };
  }
}

// The two edges of each segment follow the pressure at its endpoints.
// Rounded joints and taps remain visible even for a stroke of one point.
function outline(points: Point[]) {
  let path = '';
  for (let i = 0; i < points.length; i++) {
    const [x, y, r] = points[i];
    path += `M${round(x + r)} ${y}a${r} ${r} 0 1 1 ${-2 * r} 0a${r} ${r} 0 1 1 ${2 * r} 0Z`;
    if (!i) continue;
    const [u, v, t] = points[i - 1];
    const length = Math.hypot(x - u, y - v);
    if (!length) continue;
    const nx = (v - y) / length, ny = (x - u) / length;
    path += `M${round(u - t * nx)} ${round(v - t * ny)}L${round(x - r * nx)} ${round(y - r * ny)}L${round(x + r * nx)} ${round(y + r * ny)}L${round(u + t * nx)} ${round(v + t * ny)}Z`;
  }
  return path;
}

const Mark = memo(function Mark({ stroke }: { stroke: Stroke }) {
  return <path fill={pens[stroke.pen].color} d={outline(stroke.points)} />;
});

// Distance to a segment, including the single-point case.
function touches(stroke: Stroke, x: number, y: number, radius: number) {
  return stroke.points.some(([bx, by, r], i) => {
    const [ax, ay] = stroke.points[Math.max(0, i - 1)];
    const dx = bx - ax, dy = by - ay;
    const t = Math.min(1, Math.max(0, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
    return (x - ax - dx * t) ** 2 + (y - ay - dy * t) ** 2 <= (r + radius) ** 2;
  });
}

export function InkPad({ storageKey }: { storageKey: string }) {
  const [history, setHistory] = useState(() => load(storageKey));
  const { past, sheet, future, unavailable } = history;
  const [pen, setPen] = useState(0);
  const [eraser, setEraser] = useState(false);
  const [penOnly, setPenOnly] = useState(false);
  const [preview, setPreview] = useState<Stroke[] | null>(null);
  const active = useRef<Gesture | null>(null);
  const draft = useRef<SVGPathElement>(null);

  function commit(next: History) {
    let failed = false;
    try {
      const cleared = next.past.at(-1);
      if (next.sheet.strokes.length) {
        localStorage.setItem(storageKey, JSON.stringify({ version: 1, sheet: next.sheet }));
      } else if (cleared?.strokes.length) {
        // A cleared page can still be recovered after changing questions.
        localStorage.setItem(storageKey, JSON.stringify({ version: 1, cleared }));
      } else {
        localStorage.removeItem(storageKey);
      }
    } catch {
      failed = true;
    }
    setHistory({ ...next, unavailable: failed });
  }

  function edit(next: Sheet) {
    commit({ past: [...past.slice(-59), sheet], sheet: next, future: [] });
  }

  function sample(event: PointerEvent<SVGSVGElement>) {
    const g = active.current;
    if (!g || g.pointer !== event.pointerId) return;
    const svg = event.currentTarget;
    const matrix = svg.getScreenCTM();
    if (!matrix) return;
    const bounds = svg.getBoundingClientRect();
    const events = event.type === 'pointermove' ? event.nativeEvent.getCoalescedEvents?.() : undefined;
    for (const e of events?.length ? events : [event.nativeEvent]) {
      const x = round((e.clientX - bounds.left) / matrix.a);
      const y = round((e.clientY - bounds.top) / matrix.d);
      const last = g.last;
      const distance = last ? Math.hypot(x - last[0], y - last[1]) : 0;
      if (last && distance * matrix.a < 0.55) continue;
      if (x < 0 || y < 0 || x * matrix.a > bounds.width || y * matrix.d > bounds.height) continue;

      if (g.erasing) {
        const radius = 8 / matrix.a;
        const steps = Math.max(1, Math.ceil(distance / radius));
        // Sample the whole swipe, also when pointer events are far apart.
        for (let i = 1; i <= steps; i++) {
          const u = last ? last[0] + (x - last[0]) * i / steps : x;
          const v = last ? last[1] + (y - last[1]) * i / steps : y;
          g.sheet.strokes = g.sheet.strokes.filter(s => !touches(s, u, v, radius));
        }
        g.last = [x, y, radius];
      } else {
        const size = g.kind === 'pen' ? 0.6 + 1.65 * e.pressure : 1.2;
        const width = size / matrix.a;
        const radius = round(last ? (last[2] + width) / 2 : width);
        g.last = [x, y, radius];
        g.stroke.points.push(g.last);
        g.sheet.width = Math.max(g.sheet.width, x);
        g.sheet.height = Math.max(g.sheet.height, y);
      }
    }
    if (g.erasing) setPreview(g.sheet.strokes);
    else draft.current?.setAttribute('d', outline(g.stroke.points));
  }

  function start(event: PointerEvent<SVGSVGElement>) {
    const { pointerId, pointerType, button, currentTarget } = event;
    if (button !== 0 && !(pointerType === 'pen' && button === 5)) return;
    if (penOnly && pointerType !== 'pen') return;
    if (active.current) {
      if (pointerType !== 'pen' || active.current.kind !== 'touch') return;
      cancel();
    }
    event.preventDefault();
    currentTarget.setPointerCapture(pointerId);
    const bounds = currentTarget.getBoundingClientRect();
    active.current = {
      pointer: pointerId, kind: pointerType, erasing: eraser || button === 5,
      stroke: { pen, points: [] },
      sheet: {
        width: sheet.width || bounds.width, height: sheet.height || bounds.height,
        strokes: sheet.strokes,
      },
    };
    sample(event);
  }

  function cancel() {
    active.current = null;
    draft.current?.removeAttribute('d');
    setPreview(null);
  }

  function finish(event: PointerEvent<SVGSVGElement>) {
    const g = active.current;
    if (!g || g.pointer !== event.pointerId) return;
    if (event.type === 'pointerup') sample(event);
    if (g.erasing && g.sheet.strokes.length !== sheet.strokes.length) edit(g.sheet);
    if (!g.erasing && g.stroke.points.length) {
      edit({ ...g.sheet, strokes: [...g.sheet.strokes, g.stroke] });
    }
    cancel();
  }

  const cleared = !sheet.strokes.length && !!past.at(-1)?.strokes.length;
  return (
    <section className="ink-pad" aria-label="Rascunho à mão livre">
      <div className="ink-pad__tools" role="group" aria-label="Ferramentas de desenho">
        {pens.map(({ name, color }, i) => (
          <button type="button" key={name} title={`Caneta ${name}`} aria-label={`Caneta ${name}`}
            aria-pressed={!eraser && pen === i} onClick={() => { setPen(i); setEraser(false); }}>
            <span className="ink-pad__color" style={{ backgroundColor: color }}>
              {!eraser && pen === i && <PenLine size={15} aria-hidden />}
            </span>
          </button>
        ))}
        <button type="button" title="Borracha por traço" aria-label="Borracha por traço"
          aria-pressed={eraser} onClick={() => setEraser(!eraser)}>
          <Eraser size={19} aria-hidden /><span>Borracha</span>
        </button>
        <button type="button" title="Desfazer" aria-label="Desfazer" disabled={!past.length}
          onClick={() => commit({ past: past.slice(0, -1), sheet: past.at(-1)!, future: [sheet, ...future] })}>
          <Undo2 size={19} aria-hidden /><span>Desfazer</span>
        </button>
        <button type="button" title="Refazer" aria-label="Refazer" disabled={!future.length}
          onClick={() => commit({ past: [...past, sheet], sheet: future[0], future: future.slice(1) })}>
          <Redo2 size={19} aria-hidden /><span>Refazer</span>
        </button>
        <button type="button" title="Limpar rascunho" aria-label="Limpar rascunho"
          disabled={!sheet.strokes.length} onClick={() => edit(blank)}>
          <Trash2 size={18} aria-hidden /><span>Limpar</span>
        </button>
      </div>
      <svg className="ink-pad__paper" data-eraser={eraser} role="img" aria-label="Papel pontilhado para escrever à mão"
        preserveAspectRatio="xMinYMin meet" viewBox={sheet.width ? `0 0 ${sheet.width} ${sheet.height}` : undefined}
        onPointerDown={start} onPointerMove={sample} onPointerUp={finish}
        onPointerCancel={finish} onLostPointerCapture={finish} onContextMenu={event => event.preventDefault()}>
        {(preview ?? sheet.strokes).map((stroke, index) => <Mark key={index} stroke={stroke} />)}
        <path ref={draft} fill={pens[pen].color} />
      </svg>
      <div className="ink-pad__status">
        <label title="Ignorar o toque da mão e aceitar apenas caneta digital">
          <input type="checkbox" checked={penOnly} onChange={e => setPenOnly(e.target.checked)} />
          Só caneta
        </label>
        <span role="status" className={unavailable ? 'ink-pad__warning' : undefined}>
          {unavailable ? 'Sem gravação local' : cleared ? 'Desfazer para restaurar' :
            eraser ? 'Toque no traço para apagar' : sheet.strokes.length ? 'Salvo neste aparelho' :
            penOnly ? 'Use a caneta digital' : 'Escreva no papel'}
        </span>
      </div>
    </section>
  );
}
