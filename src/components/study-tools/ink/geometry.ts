import type { Point, Stroke } from './notebook';

export type XY = { x: number; y: number };
export type Size = { width: number; height: number };
export type Box = XY & Size;
export type Camera = XY & { zoom: number };
export const startCamera = { x: 0, y: 0, zoom: 1 };
export const round = (n: number) => Math.round(n * 100) / 100;
export const clamp = (n: number, low: number, high: number) => Math.max(low, Math.min(high, n));

export function limit(camera: Camera, screen: Size, sheet: Size): Camera {
  const minimum = Math.min(1, screen.height * sheet.width / (screen.width * sheet.height));
  const zoom = clamp(camera.zoom, minimum, 6);
  const scale = screen.width * zoom / sheet.width;
  const bounded = (n: number, max: number) => max < 0 ? max / 2 : clamp(n, 0, max);
  return {
    zoom,
    x: bounded(camera.x, sheet.width - screen.width / scale),
    y: bounded(camera.y, sheet.height - screen.height / scale),
  };
}

// Leva o ponto sob o centro dos dedos de sua posição inicial à nova posição.
export function focus(camera: Camera, screen: Size, sheet: Size, from: XY, to: XY, zoom: number): Camera {
  const before = screen.width * camera.zoom / sheet.width;
  zoom = limit({ ...camera, zoom }, screen, sheet).zoom;
  const after = screen.width * zoom / sheet.width;
  return limit({
    x: camera.x + from.x / before - to.x / after,
    y: camera.y + from.y / before - to.y / after, zoom,
  }, screen, sheet);
}

export function snap(a: Point, b: Point): Point {
  const dx = Math.abs(b[0] - a[0]), dy = Math.abs(b[1] - a[1]);
  return [dx < dy * 0.08 ? a[0] : b[0], dy < dx * 0.08 ? a[1] : b[1], a[2]];
}

function circle([x, y, radius]: Point) {
  const r = round(radius);
  return `M${round(x+r)} ${y}a${r} ${r} 0 1 1 ${round(-2*r)} 0a${r} ${r} 0 1 1 ${round(2*r)} 0Z`;
}

// Constrói os contornos esquerdo e direito segundo a pressão em cada amostra.
// Curvas quadráticas passam pelos pontos médios, com tangentes contínuas nas junções.
export function outline(points: Point[]) {
  if (points.length === 0) return '';
  if (points.length === 1) return circle(points[0]);
  const l: string[] = [], r: string[] = [];
  let last = [0, 0, 0, 0];
  for (let i = 0; i < points.length; i++) {
    const [x,y,radius] = points[i];
    const a = points[i-1] ?? points[i], b = points[i+1] ?? points[i];
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const factor = radius / (Math.hypot(dx, dy) || 1);
    const p = [x + dy*factor, y - dx*factor, x - dy*factor, y + dx*factor];
    if (i === 0) {
      l.push(`M${round(p[0])} ${round(p[1])}`);
      r.push(`L${round(p[2])} ${round(p[3])}`);
    } else {
      l.push(`Q${round(last[0])} ${round(last[1])} ${round((last[0]+p[0])/2)} ${round((last[1]+p[1])/2)}`);
      r.push(`Q${round(p[2])} ${round(p[3])} ${round((last[2]+p[2])/2)} ${round((last[3]+p[3])/2)}`);
    }
    last = p;
  }
  return l.join('') + `L${round(last[0])} ${round(last[1])}L${round(last[2])} ${round(last[3])}` +
    r.reverse().join('') + 'Z' + circle(points[0]) + circle(points.at(-1)!);
}

export function pointDistance(a: XY, b: XY) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

const cache = new WeakMap<Stroke, Box>();
export function bounds(stroke: Stroke): Box {
  const hit = cache.get(stroke);
  if (hit) return hit;
  let x = Infinity, y = Infinity, right = -Infinity, bottom = -Infinity;
  for (const [u, v, r] of stroke.points) {
    x = Math.min(x, u - r); y = Math.min(y, v - r);
    right = Math.max(right, u + r); bottom = Math.max(bottom, v + r);
  }
  const box = { x, y, width: right - x, height: bottom - y };
  cache.set(stroke, box);
  return box;
}

export function hits(b: Box, p: XY, tolerance = 0) {
  return p.x >= b.x - tolerance && p.x <= b.x + b.width + tolerance &&
    p.y >= b.y - tolerance && p.y <= b.y + b.height + tolerance;
}

export function touches(stroke: Stroke, p: XY, radius: number) {
  if (!hits(bounds(stroke), p, radius)) return false;
  return stroke.points.some(([bx, by, r], i) => {
    const [ax, ay, old] = stroke.points[Math.max(0, i-1)];
    const dx = bx - ax, dy = by - ay;
    const t = clamp(((p.x-ax)*dx + (p.y-ay)*dy) / (dx*dx + dy*dy || 1), 0, 1);
    return (p.x-ax-dx*t)**2 + (p.y-ay-dy*t)**2 <= (old + t*(r-old) + radius)**2;
  });
}

export function boxBetween(a: XY, b: XY): Box {
  return { x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), width: Math.abs(a.x-b.x), height: Math.abs(a.y-b.y) };
}

export function selectedBox(selection: Stroke[]): Box | null {
  if (!selection.length) return null;
  let x = Infinity, y = Infinity, right = -Infinity, bottom = -Infinity;
  for (const s of selection) {
    const b = bounds(s);
    x = Math.min(x,b.x); y = Math.min(y,b.y);
    right = Math.max(right,b.x+b.width); bottom = Math.max(bottom,b.y+b.height);
  }
  return { x,y,width:right-x,height:bottom-y };
}

export function moveOffset(b: Box, shift: XY, sheet: Size): XY {
  return {
    x: round(clamp(shift.x, Math.min(0,-b.x), Math.max(0, sheet.width - b.x - b.width))),
    y: round(clamp(shift.y, Math.min(0,-b.y), Math.max(0, sheet.height - b.y - b.height))),
  };
}

export function translate(stroke: Stroke, delta: XY): Stroke {
  return { ...stroke, points: stroke.points.map(([x,y,r]) => [round(x+delta.x),round(y+delta.y),r]) };
}
