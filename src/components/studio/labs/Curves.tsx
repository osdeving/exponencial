import { useState, type ReactNode } from 'react';
import { Handle, Control, Display, Choice, blue, orange, green, dark, decimal as fmt, clamp, range, fraction } from './Widgets';

const plus=(n:number)=>n<0?`− ${fmt(-n)}`:`+ ${fmt(n)}`;
const factor=(n:number)=>n===1?'':n===-1?'−':fmt(n);
const snap=(x:number,m:number,step=1)=>Number(clamp(Math.round(x/step)*step,-m,m).toFixed(4));

function map(xMin:number,xMax:number,yMin:number,yMax:number){
  const w=280/(xMax-xMin),h=210/(yMax-yMin);
  return {
    x:(x:number)=>20+(x-xMin)*w,
    y:(y:number)=>16+(yMax-y)*h,
    atX:(p:number)=>xMin+(p-20)/w,
    atY:(p:number)=>yMax-(p-16)/h,
    xMin,xMax,yMin,yMax,
  };
}
const plane = map(-8,8,-6,6);
const square = map(-3.5,3.5,-2,10);
const area = map(-.25,2.35,-.5,4.6);

function Graph({axis:ax=plane,label,children}:{axis?:typeof plane;label:string;children:ReactNode}){
  const {x,y,xMin,xMax,yMin,yMax}=ax;
  const xticks=range(Math.floor(xMax)-Math.ceil(xMin)+1).map(i=>i+Math.ceil(xMin));
  const yticks=range(Math.floor(yMax)-Math.ceil(yMin)+1).map(i=>i+Math.ceil(yMin));
  return <svg viewBox="0 0 320 244" role="img" aria-label={label} className="lab-graph">
    {xticks.map(i=><g key={i}>
      <line x1={x(i)} x2={x(i)} y1={16} y2={226} stroke={i===0?dark:'#dfe4ea'}/>
      {i!==0&&(ax!==plane||!(i%2))&&<text x={x(i)} y={y(0)+13} textAnchor="middle">{i}</text>}
    </g>)}
    {yticks.map(i=><g key={i}>
      <line y1={y(i)} y2={y(i)} x1={20} x2={300} stroke={i===0?dark:'#dfe4ea'}/>
      {i!==0&&(ax===area||!(i%2))&&<text x={x(0)-7} y={y(i)+4} textAnchor="end">{i}</text>}
    </g>)}
    <text x={306} y={y(0)+4}>x</text><text x={x(0)+7} y={13}>y</text>
    {children}
  </svg>;
}
function Curve({axis:ax=plane,fn,color=blue,dashed=false}:{
  axis?:typeof plane;fn:(x:number)=>number;color?:string;dashed?:boolean;
}) {
  const points=range(181).map(i=>{
    const u = ax.xMin+(ax.xMax-ax.xMin)*i/180;
    return `${ax.x(u).toFixed(2)},${ax.y(fn(u)).toFixed(2)}`;
  });
  return <polyline points={points.join(' ')} stroke={color} fill="none" strokeWidth={2.2} strokeDasharray={dashed?'5 3':''}/>;
}

export function Line(){
  const [a,A]=useState(2), [b,B]=useState(-1);
  const {x,y,atY}=plane;
  const result=a===0?`y = ${fmt(b)}`:`y = ${factor(a)}x${b?' '+plus(b):''}`;
  const graphic=<Graph label={result}>
    <Curve fn={u=>a*u+b}/>
    <polyline stroke={orange} strokeWidth={2} fill="none" strokeDasharray="3 2"
      points={`${x(0)},${y(b)} ${x(1)},${y(b)} ${x(1)},${y(a+b)}`}/>
    <Handle x={x(0)} y={y(b)} color={blue} drag={(_,v)=>B(snap(atY(v),3))}/>
    <Handle x={x(1)} y={y(a+b)} color={orange} drag={(_,v)=>A(snap(atY(v)-b,3,.5))}/>
  </Graph>;
  return <Display graphic={graphic} result={result} note={`De x = 0 até x = 1, a ordenada passa de ${fmt(b)} para ${fmt(a+b)}. ${a===0?'A reta é horizontal.':`A variação é ${fmt(a)}.`}`}>
    <Control name="Inclinação a" min={-3} max={3} step={.5} value={a} set={A} color={orange}/>
    <Control name="Intercepto b" min={-3} max={3} value={b} set={B} color={blue}/>
  </Display>;
}

export function Parabola(){
  const choices=[-2,-1,-.5,.5,1,2];
  const [index,I]=useState(4),[h,H]=useState(2),[k,K]=useState(-1);
  const a=choices[index];
  const {x,y,atX,atY}=plane;
  const result=`y = ${factor(a)}${h?`(x ${plus(-h)})`:'x'}²${k?' '+plus(k):''}`;
  const graphic=<Graph label={result}>
    <line x1={x(h)} x2={x(h)} y1={14} y2={226} stroke={orange} strokeDasharray="4 3"/>
    <Curve fn={u=>a*(u-h)**2+k}/>
    {[-1,1].map(dir=><circle key={dir} cx={x(h+dir)} cy={y(k+a)} r={3.8} fill={orange}/>)}
    <Handle x={x(h)} y={y(k)} color={blue} drag={(u,v)=>{H(snap(atX(u),5));K(snap(atY(v),4))}}/>
  </Graph>;
  const note=`O ${a>0?'mínimo':'máximo'} é ${fmt(k)} em x = ${fmt(h)}. Uma unidade à esquerda ou à direita do vértice, a ordenada é ${fmt(k+a)}.`;
  return <Display result={result} graphic={graphic} note={note}>
    <Control name="Coeficiente a" min={0} max={5} value={index} set={I} formatted={fmt(a)} color={orange}/>
    <Control name="Posição horizontal h" min={-5} max={5} value={h} set={H} color={blue}/>
    <Control name="Altura k" min={-4} max={4} value={k} set={K} color={blue}/>
  </Display>;
}

export function Derivative(){
  const [v,V]=useState(1), [h,H]=useState(1);
  const {x,y,atX}=square;
  const t=Number((v+h).toFixed(2)),m=2*v+h;
  const result= h===0 ? `f′(${fmt(v)}) = ${fmt(2*v)}` :
    `Δy / Δx = ${fmt(t*t-v*v,4)} / (${fmt(h)}) = ${fmt(m)}`;
  const graphic=<Graph axis={square} label={result}>
    <Curve axis={square} fn={u=>u*u}/>
    <Curve axis={square} fn={u=>2*v*(u-v)+v*v} color={green} dashed={!!h}/>
    {h!==0&&<Curve axis={square} fn={u=>m*(u-v)+v*v} color={orange}/>}
    <Handle x={x(v)} y={y(v*v)} color={blue} drag={u=>V(snap(atX(u),2,.25))}/>
    {h!==0&&<Handle x={x(t)} y={y(t*t)} color={orange} drag={u=>H(snap(atX(u)-v,1,.05))}/>}
  </Graph>;
  return <Display result={result} graphic={graphic}
    note={h===0?'Os pontos coincidem. O quociente 0/0 não existe. A reta verde tem a inclinação obtida pelo limite.':
      `A secante laranja tem inclinação ${fmt(m)}. A tangente verde tem inclinação ${fmt(2*v)}.`}>
    <Control name="Ponto inicial x" min={-2} max={2} step={.25} value={v} set={V} color={blue}/>
    <Control name="Deslocamento h" min={-1} max={1} step={.05} value={h} set={H} color={orange}/>
    <Choice name="Deslocamentos" options={['−0,1','0','0,1']} current={[-.1,0,.1].indexOf(h)} choose={i=>H([-.1,0,.1][i])}/>
  </Display>;
}

export function Integral(){
  const [n,N]=useState(5), [right,R]=useState(0);
  const {x,y}=area;
  const dx=2/n;
  const sum=range(n).reduce((s,i)=>s+(i+right)**2,0);
  const result=`Soma = ${fraction(8*sum,n**3)}`;
  const graphic=<Graph axis={area} label={result}>
    {range(n).map(i=>{
      const h=((i+right)*dx)**2;
      return <rect key={i} x={x(i*dx)} y={y(h)} width={x(dx)-x(0)} height={y(0)-y(h)}
        fill={right?'#ffb78480':'#86d6bd80'} stroke={right?orange:green} strokeWidth={.9}/>;
    })}
    <Curve axis={area} fn={u=>u*u}/>
  </Graph>;
  return <Display graphic={graphic} result={result} note={`A largura é ${fraction(2,n)}. A diferença entre a soma superior e a inferior é ${fraction(8,n)} ${n===8?'unidade':'unidades'} de área.`}>
    <Control name="Retângulos" min={1} max={32} value={n} set={N}/>
    <Choice name="Altura pela extremidade" options={['Esquerda','Direita']} current={right} choose={R}/>
  </Display>;
}

export function Determinant(){
  const [a,A]=useState(3),[b,B]=useState(1),[c,C]=useState(-1),[d,D]=useState(3);
  const {x,y,atX,atY}=plane;
  const det=a*d-b*c, result=`det(u, v) = ${fmt(det)}`;
  const graphic=<Graph label={result}>
    <polygon fill="#47cd962e" stroke={green} strokeDasharray="4 3" strokeWidth={1.4}
      points={[[0,0],[a,b],[a+c,b+d],[c,d]].map(([u,v])=>`${x(u)},${y(v)}`).join(' ')}/>
    <line x1={x(0)} y1={y(0)} x2={x(a)} y2={y(b)} stroke={blue} strokeWidth={2.5}/>
    <line x1={x(0)} y1={y(0)} x2={x(c)} y2={y(d)} stroke={orange} strokeWidth={2.5}/>
    <Handle x={x(a)} y={y(b)} color={blue} drag={(u,v)=>{A(snap(atX(u),4));B(snap(atY(v),3))}}/>
    <Handle x={x(c)} y={y(d)} color={orange} drag={(u,v)=>{C(snap(atX(u),4));D(snap(atY(v),3))}}/>
  </Graph>;
  return <Display result={result} graphic={graphic}
    note={`ad − bc = ${fmt(a*d)} − (${fmt(b*c)}). ${det===0?'O paralelogramo se reduziu a um segmento ou a um ponto.':`A área é |${fmt(det)}| = ${Math.abs(det)}.`}`}>
    <Control name="u · coordenada a" color={blue} min={-4} max={4} value={a} set={A}/>
    <Control name="u · coordenada b" color={blue} min={-3} max={3} value={b} set={B}/>
    <Control name="v · coordenada c" color={orange} min={-4} max={4} value={c} set={C}/>
    <Control name="v · coordenada d" color={orange} min={-3} max={3} value={d} set={D}/>
    <button type="button" onClick={()=>{A(c);B(d);C(a);D(b)}}>Trocar u e v</button>
  </Display>;
}
const expPlane=map(-2.6,2.6,-1,10);
export function Exponential(){
  const bases=['1/3','1/2','2','3'];
  const [base,B]=useState(2),[n,N]=useState(1);
  const b=[1/3,1/2,2,3][base];
  const {x,y,atX}=expPlane;
  const value=b**n;
  function exact(t:number){
    const v=b**t;
    return v<1?'1/'+Math.round(1/v):String(Math.round(v));
  }
  const graphic=<Graph axis={expPlane} label={'Curva exponencial de base '+bases[base]}>
    <Curve axis={expPlane} fn={t=>b**t}/>
    <polyline points={[[n,0],[n,value],[0,value]].map(([u,v])=>x(u)+','+y(v)).join(' ')}
      stroke={orange} strokeDasharray="4 3" strokeWidth={1.6} fill="none"/>
    {[-2,-1,0,1,2].map(t=><circle key={t} cx={x(t)} cy={y(b**t)} fill={blue} r={3}/>)}
    <Handle x={x(n)} y={y(value)} color={orange} drag={p=>N(snap(atX(p),2))}/>
  </Graph>;
  const result=<span className="lab-values">
    <span>({bases[base]})<sup>{fmt(n)}</sup> = {exact(n)}</span>
    <span>log<sub>{bases[base]}</sub>({exact(n)}) = {fmt(n)}</span>
  </span>;
  return <Display graphic={graphic} result={result}
    note={'Da posição '+fmt(n)+' para '+fmt(n+1)+', a altura passa de '+exact(n)+' para '+exact(n+1)+'. O fator é '+bases[base]+'.'}>
    <strong>Base</strong>
    <Choice name="Base" options={bases} current={base} choose={B}/>
    <Control name="Expoente x" min={-2} max={2} value={n} set={N} color={orange}/>
  </Display>;
}

export function Statistics(){
  const [values,set]=useState([2,4,5,6,8]);
  const total=values.reduce((a,b)=>a+b,0),mean=total/5;
  const variance=values.reduce((s,v)=>s+(v-mean)**2,0)/5;
  const median=[...values].sort((a,b)=>a-b)[2];
  const y=(v:number)=>203-v*17;
  const change=(i:number,v:number)=>set(values.map((n,index)=>index===i?v:n));
  const result='Média = '+total+'/5 = '+fmt(mean);
  const graphic=<svg viewBox="0 0 320 234" role="img" aria-label={result}>
    {range(6).map(i=><g key={i}>
      <line x1={30} y1={y(2*i)} x2={306} y2={y(2*i)} stroke={i===0?dark:'#dce2ec'}/>
      <text x={22} y={y(2*i)+4} textAnchor="end">{i*2}</text>
    </g>)}
    {values.map((v,i)=><g key={i}>
      <rect x={39+55*i} y={y(v)} width={34} height={17*v} fill="#bad3ff"/>
      <text x={56+55*i} y={223} textAnchor="middle">{i+1}</text>
    </g>)}
    <line x1={30} y1={y(mean)} x2={306} y2={y(mean)} stroke={orange} strokeWidth={2.4} strokeDasharray="6 3"/>
    {values.map((v,i)=><Handle key={i} color={blue} x={56+55*i} y={y(v)} drag={(_,p)=>change(i,clamp(Math.round((203-p)/17),0,10))}/>)}
  </svg>;
  return <Display graphic={graphic} result={result}
    note={'Mediana = '+median+'. Variância da população = '+fmt(variance)+'.'}>
    {values.map((n,i)=><Control key={i} name={'Coluna '+(i+1)} value={n} min={0} max={10} set={v=>change(i,v)} color={blue}/>)}
    <button type="button" onClick={()=>set([5,5,5,5,5])}>Igualar a 5</button>
  </Display>;
}
