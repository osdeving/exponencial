import { memo } from 'react';
import { colors, type Paper, type Stroke } from './notebook';
import { outline } from './geometry';

export const Mark = memo(function Mark({ stroke, shift }: { stroke: Stroke, shift?: string }) {
  return <path fill={colors[stroke.pen].hex} opacity={stroke.highlighter ? 0.42 : 1}
    transform={shift} d={outline(stroke.points)} />;
});

export function Pattern({ id, paper, step }:{ id: string; paper: Paper; step: number }) {
  const s = paper === 'lines' ? step * 1.65 : step;
  const mid = s / 2, line = s / 21;
  return <defs>
    <pattern id={id} width={s} height={s} patternUnits="userSpaceOnUse">
      {paper === 'dots' && <circle cx={mid} cy={mid} r={s/16} fill="#bdc5cf"/>}
      {paper === 'lines' && <line x1={0} y1={mid} x2={s} y2={mid} strokeWidth={line} stroke="#c5d2e2"/>}
      {paper === 'grid' && <polyline points={`0,${mid} ${s},${mid}`} strokeWidth={line} stroke="#d3dce8"/>}
      {paper === 'grid' && <line x1={mid} y1={0} x2={mid} y2={s} strokeWidth={line} stroke="#d3dce8"/>}
    </pattern>
  </defs>;
}

// A página exportada independe do zoom, da seleção e do tamanho do aparelho.
export async function downloadPage(surface: SVGSVGElement, page: number) {
  const drawing = surface.cloneNode(true) as SVGSVGElement;
  drawing.querySelectorAll('[data-preview]').forEach(node => node.remove());
  const width = Number(surface.dataset.width), height = Number(surface.dataset.height);
  const scale = Math.min(2400 / Math.max(width,height), 4);
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(width * scale);
  canvas.height = Math.ceil(height * scale);
  drawing.setAttribute('viewBox', `0 0 ${width} ${height}`);
  drawing.setAttribute('width', String(canvas.width));
  drawing.setAttribute('height', String(canvas.height));
  const data = new Blob([new XMLSerializer().serializeToString(drawing)], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(data);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Imagem indisponível');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.drawImage(image,0,0);
    const result = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve,'image/png'));
    if (!result) throw new Error('Imagem indisponível');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(result);
    a.download = `exponencial-folha-${page + 1}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  } finally { URL.revokeObjectURL(url); }
}
