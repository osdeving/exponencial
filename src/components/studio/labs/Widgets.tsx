import { type ReactNode, useRef, type PointerEvent } from 'react';
import { Minus, Plus } from 'lucide-react';

export const blue = '#174cb9';
export const orange = '#bb490c';
export const dark = '#171920';
export const green = '#087458';
export const clamp = (x:number,lo:number,hi:number)=>Math.min(hi,Math.max(lo,x));
export const decimal = (n:number,digits=3)=>Number(n.toFixed(digits)).toLocaleString('pt-BR',{maximumFractionDigits:digits}).replace('-','−');
export const gcd = (a:number,b:number):number => b===0?Math.abs(a):gcd(b,a%b);
export function fraction(a:number,b:number){
  const d=gcd(a,b);
  return b===d ? decimal(a/d) : `${decimal(a/d)}/${b/d}`;
}
export const range = (n:number)=>Array.from({length:n},(_,i)=>i);

export function Control({name,value,set,min,max,step=1,formatted,color=dark}:{
  name:string;value:number;set:(n:number)=>void;min:number;max:number;step?:number;formatted?:string;color?:string;
}) {
  const change=(v:number)=>set(clamp(Number(v.toFixed(8)),min,max));
  return <div className="lab-slider">
    <div><span>{name}</span><strong style={{color}}>{formatted??decimal(value)}</strong></div>
    <div>
      <button type="button" aria-label={`Diminuir ${name}`} disabled={value<=min} onClick={()=>change(value-step)}><Minus size={15}/></button>
      <input type="range" aria-label={name} min={min} max={max} step={step} value={value} style={{accentColor:color}}
        aria-valuetext={formatted??decimal(value)} onChange={e=>change(Number(e.target.value))}/>
      <button type="button" aria-label={`Aumentar ${name}`} disabled={value>=max} onClick={()=>change(value+step)}><Plus size={15}/></button>
    </div>
  </div>;
}

export function Display({graphic,children,result,note}:{
  graphic:ReactNode; children:ReactNode; result:ReactNode; note:ReactNode;
}) {
  return <div className="lab-workbench">
    <div className="lab-view">{graphic}</div>
    <div className="lab-controls">{children}</div>
    <div className="lab-readout" aria-live="polite" aria-atomic="true">
      <strong>{result}</strong>
      <div>{note}</div>
    </div>
  </div>;
}

export function Handle({x,y,color,drag}:{x:number;y:number;color:string;drag:(x:number,y:number)=>void}) {
  const active = useRef<number | null>(null);
  function move(e:PointerEvent<SVGCircleElement>){
    if(active.current!==e.pointerId)return;
    const matrix=e.currentTarget.getScreenCTM();
    if(!matrix)return;
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
    drag(p.x,p.y);
  }
  return <g>
    <circle cx={x} cy={y} r={10} fill={color} opacity={0.13}/>
    <circle cx={x} cy={y} r={5.5} fill={color} stroke="white" strokeWidth={1.6}/>
    <circle cx={x} cy={y} r={17} className="lab-drag" fill="transparent" aria-hidden
      onPointerDown={e=>{e.preventDefault();active.current=e.pointerId;e.currentTarget.setPointerCapture(e.pointerId)}}
      onPointerMove={move} onPointerUp={e=>{if(e.pointerId===active.current)active.current=null}}
      onLostPointerCapture={()=>{active.current=null}}/>
  </g>;
}

export function Choice({options,current,choose,name}:{options:string[];current:number;choose:(index:number)=>void;name:string}){
  return <div className="lab-choice" role="group" aria-label={name}>
    {options.map((s,i)=><button type="button" key={s} aria-pressed={current===i} onClick={()=>choose(i)}>{s}</button>)}
  </div>;
}
