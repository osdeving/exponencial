import { forwardRef, useId, useImperativeHandle, useLayoutEffect, useRef, useState, type PointerEvent } from 'react';
import { boxBetween, clamp, bounds, focus, hits, limit, moveOffset, outline, pointDistance,
  round, selectedBox, snap, startCamera, touches, translate, type Box, type Camera, type XY } from './geometry';
import { colors, paperLabels, type Point, type Sheet, type Stroke, type Tool } from './notebook';
import { Mark, Pattern } from './paper';

type Gesture = {
  pointer: number;
  pointerType: string;
  tool: Tool | 'move';
  camera: Camera;
  origin: XY;
  start: XY;
  last: XY;
  stroke: Stroke;
  remaining: Stroke[];
};
type Props = {
  sheet: Sheet;
  tool: Tool;
  pen: number;
  width: number;
  penOnly: boolean;
  selection: Stroke[];
  select: (strokes: Stroke[]) => void;
  draw: (sheet: Sheet) => void;
  cameras: Map<number, Camera>;
  page: number;
  onZoom: (zoom: number) => void;
};
export type Viewport = {
  svg: SVGSVGElement;
  zoom: (value: number | 'fit' | 'width') => void;
};
type SVGEvent = PointerEvent<SVGSVGElement>;
const middle = (a: XY,b: XY) => ({ x:(a.x+b.x)/2, y:(a.y+b.y)/2 });
const position = (e: globalThis.PointerEvent, rect: DOMRect) => ({ x: e.clientX-rect.left, y:e.clientY-rect.top });

export const Surface = forwardRef<Viewport, Props>(function Surface({
  sheet, tool, pen, width, penOnly, selection, select, draw, onZoom, page, cameras,
}, ref) {
  const paper = useRef<SVGSVGElement>(null);
  const preview = useRef<SVGPathElement>(null);
  const gesture = useRef<Gesture>(null);
  const fingers = useRef(new Map<number,XY>());
  const pinch = useRef<{ center: XY; distance: number; camera: Camera }>(null);
  const frame = useRef<number>(0);
  const [screen, setScreen] = useState({ width: 360, height: 220 });
  const [camera, setCamera] = useState(() => cameras.get(page) ?? startCamera);
  const [remaining, setRemaining] = useState<Stroke[] | null>(null);
  const [marquee, setMarquee] = useState<Box | null>(null);
  const [shift, setShift] = useState<XY | null>(null);
  const selected = selectedBox(selection);
  const id = 'paper' + useId().replace(/[^a-z0-9]/gi,'');
  const view = limit(camera, screen, sheet);
  const scale = screen.width * view.zoom / sheet.width;
  const center = { x: screen.width/2, y: screen.height/2 };

  useLayoutEffect(() => {
    const el = paper.current!;
    const measure = () => {
      const { width, height } = el.getBoundingClientRect();
      if (width && height) setScreen({ width,height });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => { observer.disconnect(); cancelAnimationFrame(frame.current); };
  }, []);
  useLayoutEffect(() => onZoom(view.zoom), [view.zoom, onZoom]);
  useLayoutEffect(() => { cameras.set(page,camera); },[cameras, page, camera]);
  useImperativeHandle(ref, () => ({
    svg: paper.current!,
    zoom(value) {
      if (value === 'width') setCamera(startCamera);
      else if (value === 'fit') setCamera(limit({ ...startCamera, zoom:0 },screen,sheet));
      else setCamera(focus(view,screen,sheet,center,center,value));
    },
  }));

  useLayoutEffect(() => {
    const el = paper.current!;
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      const { left, top } = el.getBoundingClientRect();
      const cursor = { x:e.clientX-left, y:e.clientY-top };
      const factor = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? screen.height : 1;
      setCamera(old => {
        const current = limit(old,screen,sheet);
        if (e.ctrlKey || e.metaKey) {
          return focus(current,screen,sheet,cursor,cursor,current.zoom * Math.exp(-e.deltaY * factor * 0.008));
        }
        return focus(current,screen,sheet,center,{ x:center.x-e.deltaX*factor, y:center.y-e.deltaY*factor },current.zoom);
      });
    };
    el.addEventListener('wheel',wheel,{ passive:false });
    return () => el.removeEventListener('wheel',wheel);
  }, [screen, sheet]);

  function local(p: XY): XY {
    return { x: round(view.x+p.x/scale), y:round(view.y+p.y/scale) };
  }

  function cancel() {
    cancelAnimationFrame(frame.current);
    frame.current = 0;
    gesture.current = null;
    preview.current?.removeAttribute('d');
    setRemaining(null);
    setMarquee(null);
    setShift(null);
  }

  function paint(g: Gesture) {
    if (frame.current) return;
    frame.current = requestAnimationFrame(() => {
      if (gesture.current === g) preview.current?.setAttribute('d',outline(g.stroke.points));
      frame.current = 0;
    });
  }

  function sample(event: SVGEvent) {
    const rect = event.currentTarget.getBoundingClientRect();
    const pos = position(event.nativeEvent,rect);
    if (fingers.current.has(event.pointerId)) fingers.current.set(event.pointerId,pos);
    const zoom = pinch.current;
    if (zoom) {
      const [a,b] = fingers.current.values();
      if (a && b) setCamera(focus(zoom.camera,screen,sheet,zoom.center,middle(a,b),
        zoom.camera.zoom * pointDistance(a,b) / zoom.distance));
      return;
    }
    const g = gesture.current;
    if (!g || g.pointer !== event.pointerId) return;
    if (g.tool === 'pan') {
      setCamera(focus(g.camera,screen,sheet,g.origin,pos,g.camera.zoom));
      return;
    }
    const all = event.type === 'pointermove' ? event.nativeEvent.getCoalescedEvents?.() : undefined;
    for (const e of all?.length ? all : [event.nativeEvent]) {
      const p = local(position(e,rect));
      const dist = pointDistance(g.last,p);
      if (g.tool === 'select' || g.tool === 'move') {
        g.last = p;
        if (g.tool === 'move' && selected) setShift(movement(g,selected));
        else setMarquee(boxBetween(g.start,p));
        continue;
      }
      const points = g.stroke.points;
      if (points.length && dist * scale < 0.6) continue;
      if (p.x < 0 || p.y < 0 || p.x > sheet.width || p.y > sheet.height) continue;
      if (g.tool === 'eraser') {
        const radius = 9 / scale;
        const n = Math.max(1,Math.ceil(dist/radius));
        for (let i = 1; i <= n; i++) {
          const hit = { x:g.last.x + (p.x-g.last.x)*i/n, y:g.last.y + (p.y-g.last.y)*i/n };
          g.remaining = g.remaining.filter(s => !touches(s,hit,radius));
        }
        setRemaining(g.remaining);
      } else {
        const last = points.at(-1);
        const pressure = g.tool === 'pen' && g.pointerType === 'pen' && e.pressure > 0
          ? 0.36 + 1.45 * e.pressure : 1;
        const target = width * pressure * sheet.width / 1280;
        const radius = round(last ? last[2] * 0.5 + target * 0.5 : target);
        const point: Point = [p.x,p.y,Math.max(0.01,radius)];
        if (g.tool === 'ruler' && points.length) points[1] = snap(points[0],point);
        else points.push(point);
      }
      g.last = p;
    }
    if (g.stroke.points.length) paint(g);
  }

  function movement(g: Gesture, box: Box) {
    return moveOffset(box,{ x:g.last.x-g.start.x, y:g.last.y-g.start.y },sheet);
  }

  function start(e: SVGEvent) {
    const { pointerId, pointerType, button, currentTarget } = e;
    const eraserEnd = pointerType === 'pen' && (button === 5 || button === 2);
    if (button !== 0 && !eraserEnd) return;
    if (gesture.current?.pointerType === 'pen') return;
    e.preventDefault();
    currentTarget.setPointerCapture(pointerId);
    const pos = position(e.nativeEvent,currentTarget.getBoundingClientRect());
    if (pointerType === 'touch') {
      fingers.current.set(pointerId,pos);
      if (fingers.current.size === 2) {
        cancel();
        const [a,b] = fingers.current.values();
        pinch.current = { camera:view,center:middle(a,b),distance:Math.max(1,pointDistance(a,b)) };
        return;
      }
      if (fingers.current.size > 2 || (penOnly && tool !== 'pan')) return;
    }
    if (pointerType === 'pen') {
      cancel();
      fingers.current.clear();
      pinch.current = null;
    }
    if (gesture.current || pinch.current) return;
    if (penOnly && pointerType === 'mouse' && tool !== 'pan') return;
    const p = local(pos);
    const action = eraserEnd ? 'eraser' : tool === 'select' && selected && hits(selected,p,8/scale) ? 'move' : tool;
    if (action !== 'pan' && action !== 'move' && selection.length) select([]);
    if (action !== 'pan' && !hits({ x:0, y:0, ...sheet },p)) return;
    gesture.current = {
      pointer:pointerId, pointerType, tool:action, camera:view, origin:pos, start:p, last:p,
      stroke:{ pen, points:[], highlighter:action === 'highlighter' || undefined },
      remaining:sheet.strokes,
    };
    sample(e);
  }

  function finish(e: SVGEvent) {
    if (e.type === 'pointerup') sample(e);
    if (fingers.current.delete(e.pointerId) && fingers.current.size < 2) pinch.current = null;
    const g = gesture.current;
    if (!g || g.pointer !== e.pointerId) return;
    if (e.type === 'pointercancel') { cancel(); return; }
    if (g.tool === 'eraser' && g.remaining.length !== sheet.strokes.length) {
      draw({ ...sheet, strokes:g.remaining });
    } else if (g.tool === 'select') {
      const b = boxBetween(g.start,g.last);
      if (Math.max(b.width,b.height)*scale < 6) {
        const hit = [...sheet.strokes].reverse().find(s => touches(s,g.start,7/scale));
        select(hit ? [hit] : []);
      } else {
        select(sheet.strokes.filter(s => {
          const r = bounds(s);
          return hits(b,{ x:r.x+r.width/2,y:r.y+r.height/2 });
        }));
      }
    } else if (g.tool === 'move' && selected) {
      const delta = movement(g,selected);
      if (delta.x || delta.y) {
        const next = sheet.strokes.map(s => selection.includes(s) ? translate(s,delta) : s);
        draw({ ...sheet,strokes:next });
        select(next.filter((_,i) => selection.includes(sheet.strokes[i])));
      }
    } else if (g.stroke.points.length) {
      draw({ ...sheet,strokes:[...sheet.strokes,g.stroke] });
    }
    cancel();
  }

  const box = marquee || selected;
  const offset = shift ? `translate(${shift.x} ${shift.y})` : undefined;
  const pad = marquee ? 0 : 5/scale;
  return <svg ref={paper} className="ink-pad__paper" data-tool={tool}
    data-width={sheet.width} data-height={sheet.height}
    role="img" aria-label={`Papel ${paperLabels[sheet.paper].toLowerCase()} para escrever à mão`}
    viewBox={`${view.x} ${view.y} ${screen.width/scale} ${screen.height/scale}`}
    onPointerDown={start} onPointerMove={sample} onPointerUp={finish}
    onPointerCancel={finish} onLostPointerCapture={finish} onContextMenu={e => e.preventDefault()}>
    <Pattern id={id} paper={sheet.paper} step={sheet.width / 24}/>
    <rect width={sheet.width} height={sheet.height} fill="white"/>
    {sheet.paper !== 'blank' && <rect width={sheet.width} height={sheet.height} fill={`url(#${id})`}/>}
    {(remaining ?? sheet.strokes).map((stroke,i) =>
      <Mark key={i} stroke={stroke} shift={shift && selection.includes(stroke) ? offset : undefined}/>)}
    <path data-preview="" ref={preview} fill={colors[pen].hex} opacity={tool === 'highlighter' ? 0.42 : 1}/>
    {box && <rect data-preview="" transform={offset} x={box.x-pad} y={box.y-pad}
      width={box.width+pad*2} height={box.height+pad*2} fill="#184fd915" stroke="#164cce"
      strokeWidth={1.5/scale} strokeDasharray={`${5/scale} ${3/scale}`}/>}
  </svg>;
});
