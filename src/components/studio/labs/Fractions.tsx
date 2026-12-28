import { useState } from 'react';
import { blue, orange, green, dark, clamp, Control, Display, fraction, gcd, range } from './Widgets';

const length = 286;
const start = 17;
function Bar({y,n,d,color,parts=d,tap}:{
  y:number;n:number;d:number;color:string;parts?:number;tap?:(n:number)=>void;
}){
  return <g transform={`translate(${start} ${y})`}>
    <rect width={length} height={24} fill="white"/>
    <rect width={length*n/d} height={24} fill={color}/>
    {range(parts-1).map(i=><line key={i} x1={length*(i+1)/parts} y1={0} x2={length*(i+1)/parts} y2={24}
      stroke={(i+1)/parts<=n/d?'#fff':'#b2bac6'} strokeWidth={.8}/>)}
    {parts!==d&&range(d-1).map(i=><line key={i} x1={length*(i+1)/d} y1={0} x2={length*(i+1)/d}
      y2={24} stroke={dark} strokeWidth={1.6}/>)}
    <rect width={length} height={24} fill="transparent" stroke={dark} strokeWidth={1.25} cursor={tap?'pointer':'auto'}
      onClick={e=>{
        if(!tap)return;
        const b=e.currentTarget.getBoundingClientRect();
        tap(clamp(Math.round((e.clientX-b.left)*d/b.width),0,d));
      }}/>
  </g>;
}

type Mode = 'equivalencia'|'soma'|'divisao'|'multiplicacao';
export function Fractions({mode}:{mode:Mode}){
  const eq=mode==='equivalencia', plus=mode==='soma', times=mode==='multiplicacao', div=mode==='divisao';
  const [b,B] = useState(plus||times?2:4);
  const [a,A] = useState(plus||times?1:3);
  const [d,D] = useState(div?2:3);
  const [c,C] = useState(times?2:1);
  const [k,K] = useState(3);
  const m=b*d/gcd(b,d);
  const left=a*m/b,right=c*m/d;
  const total=left+right;
  const p=`${a}/${b}`,q=`${c}/${d}`;
  const whole=Math.floor(a*d/(b*c||1));
  const rest=a*d-whole*b*c;
  const result=eq ? `${p} = ${a*k}/${b*k}`
    : plus ? `${p} + ${q} = ${fraction(total,m)}`
    : times ? `${p} × ${q} = ${fraction(a*c,b*d)}`
    : `${p} ÷ ${q} = ${fraction(a*d,b*c)}`;
  const note=eq ? `Cada pedaço ${k===1?'ficou inteiro':'foi dividido em '+k+' partes'}. A fração da barra que recebeu tinta continua a mesma.`
    : plus ? `A unidade comum é 1/${m}. Ao reunir as partes dessa medida, obtemos ${left} + ${right} = ${total}.`
    : times ? `A malha tem ${b} × ${d} = ${b*d} ${b*d===1?'célula':'células'}. A área comum corresponde a ${a} × ${c} = ${a*c} ${a*c===1?'célula':'células'}.`
    : `${whole===1?'Cabe uma medida inteira':whole===0?'Não cabe uma medida inteira':`Cabem ${whole} medidas inteiras`}${rest?`${whole?' e mais':'. O trecho equivale a'} ${fraction(rest,b*c)} de uma medida`:''}. A conferência é ${fraction(a*d,b*c)} × ${q} = ${p}.`;
  const graphic=<svg viewBox="0 0 320 222" role="img" aria-label={result}>
    {times?<g transform="translate(68 27)">
      <text x={90} y={-8} textAnchor="middle" fill={blue}>{p} da largura</text>
      <text x={-86} y={-12} textAnchor="middle" fill={orange} transform="rotate(-90)">{q} da altura</text>
      {range(b).map(i=>range(d).map(j=>
        <rect key={i+'-'+j} x={i*180/b} y={j*174/d} width={180/b} height={174/d} stroke={dark} strokeWidth={1}
          fill={i<a&&j<c?green:i<a?'#cfe1ff':j<c?'#ffd5b9':'white'}/>))}
    </g>:<>
      <text x={start} y={24} fill={blue}>{eq?`${a} de ${b} ${b===1?'parte':'partes'}`:plus?`${p} = ${left}/${m}`:`Trecho a medir · ${p}`}</text>
      <Bar y={33} n={a} d={b} color={blue} parts={plus?m:b} tap={A}/>
      <text x={start} y={86} fill={eq?blue:orange}>{eq?`${a*k} de ${b*k} ${b*k===1?'parte':'partes'}`:plus?`${q} = ${right}/${m}`:`Uma medida · ${q}`}</text>
      <Bar y={95} n={eq?a:c} d={eq?b:d} color={eq?blue:orange} parts={eq?k*b:plus?m:d} tap={eq?A:div?n=>C(Math.max(1,n)):C}/>
      {eq&&<>
        <line x1={start+length*a/b} y1={32} x2={start+length*a/b} y2={171} stroke={blue} strokeDasharray="4 4"/>
        <line x1={start} y1={171} x2={start+length} y2={171} stroke={dark}/>
        <circle cx={start+length*a/b} cy={171} r={4} fill={blue}/>
        <text x={start} y={195}>0</text><text x={start+length} y={195} textAnchor="end">1</text>
        <text x={start+length/2} y={195} textAnchor="middle" fill={blue}>× {k}/{k} = × 1</text>
      </>}
      {plus&&<>
        <text x={start} y={151} fill={green}>Soma · {total}/{m}</text>
        <Bar y={160} n={Math.min(total,m)} d={m} color={green}/>
        {total>m&&<Bar y={190} n={total-m} d={m} color={green}/>}
      </>}
      {div&&<>
        <text x={start} y={153}>Medidas sobre o trecho</text>
        <rect x={start} y={163} width={length*a/b} height={22} fill="#bcdbff"/>
        {range(Math.ceil(d/c)).map(i=>
          <rect key={i} x={start+i*length*c/d} y={163} width={length*Math.min(c,d-i*c)/d} height={22}
            fill={i<whole?orange:'none'} stroke={i<whole?'white':orange} strokeDasharray={i<whole?'':'4 3'}/>)}
        <line x1={start+length*a/b} y1={159} x2={start+length*a/b} y2={192} stroke={blue} strokeWidth={2}/>
        <text x={start} y={208} fill={blue}>Fim do trecho em {p}</text>
      </>}
    </>}
  </svg>;
  return <Display graphic={graphic} result={result} note={note}>
    <Control name={times?'Colunas pintadas':'Numerador'} color={blue} min={0} max={b} value={a} set={A}/>
    <Control name={times?'Total de colunas':'Denominador'} color={blue} min={1} max={8} value={b} set={v=>{B(v);A(Math.min(v,a))}}/>
    {eq?<Control name="Fator de subdivisão" min={1} max={6} value={k} set={K}/>:<>
      <Control name={times?'Linhas pintadas':'Segundo numerador'} color={orange} min={div?1:0} max={d} value={c} set={C}/>
      <Control name={times?'Total de linhas':'Segundo denominador'} color={orange} min={1} max={8} value={d} set={v=>{D(v);C(Math.min(v,c))}}/>
    </>}
  </Display>;
}
