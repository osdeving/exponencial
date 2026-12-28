import { useState } from 'react';
import { blue, orange, dark, green, Handle, Control, Choice, Display, decimal, fraction, gcd, range } from './Widgets';

function pi(angle:number){
  const d=gcd(angle,180);
  return !angle ? '0' : `${angle===d?'':angle/d}π${d===180?'':'/'+180/d}`;
}
function trigText(angle:number,mode:'sin'|'cos'|'tan'){
  const rad=angle*Math.PI/180;
  if(mode==='tan'&&angle%180===90)return 'indefinida';
  const n=Math[mode](rad);
  if(Math.abs(n)<1e-10)return '= 0';
  const exact:[number,string][]=[[1,'1'],[.5,'1/2'],[Math.SQRT1_2,'√2/2'],[Math.sqrt(3)/2,'√3/2'],
    [Math.sqrt(3),'√3'],[1/Math.sqrt(3),'√3/3']];
  const value=exact.find(([v])=>Math.abs(v-Math.abs(n))<1e-10);
  return value?`= ${n<0?'−':''}${value[1]}`:`≈ ${decimal(n)}`;
}
export function Circle(){
  const [angle,set]=useState(60);
  const steps=[0,30,45,60,90,120,135,150,180,210,225,240,270,300,315,330,360];
  const theta=angle*Math.PI/180;
  const at=(t:number,r:number)=>[160+r*Math.cos(t),122-r*Math.sin(t)];
  const [x,y]=at(theta,95);
  const [u,v]=at(theta,27);
  const result=`${angle}° = ${pi(angle)} rad`;
  const graphic=<svg viewBox="0 0 320 244" role="img" aria-label={result}>
    <circle cx={160} cy={122} r={95} fill="#f4f7fa" stroke={dark} strokeWidth={1.6}/>
    <line x1={28} y1={122} x2={292} y2={122} stroke={dark}/>
    <line x1={160} y1={14} x2={160} y2={230} stroke={dark}/>
    <text x={269} y={114}>0°</text>
    <text x={167} y={18}>90°</text>
    <text x={25} y={114}>180°</text>
    <text x={167} y={235}>270°</text>
    {steps.slice(0,-1).map(t=>{
      const [a,b]=at(t*Math.PI/180,95);
      return <circle key={t} cx={a} cy={b} r={2.4} fill={dark}/>;
    })}
    {angle===360?<circle cx={160} cy={122} r={27} fill="#76ed9655" stroke={green}/>:
      <path fill="#76ed9655" stroke={green} d={`M160,122 L187,122 A27,27 0 ${angle>180?1:0} 0 ${u},${v} Z`}/>}
    <polyline points={`${x},122 ${x},${y} 160,${y}`} fill="none" stroke="#575d69" strokeDasharray="4 3"/>
    <line x1={160} y1={122} x2={x} y2={y} stroke={dark} strokeWidth={2}/>
    <line x1={160} y1={122} x2={x} y2={122} stroke={blue} strokeWidth={3.5}/>
    <line x1={160} y1={122} x2={160} y2={y} stroke={orange} strokeWidth={3.5}/>
    <Handle x={x} y={y} color={green} drag={(a,b)=>{
      const deg=Math.round(Math.atan2(122-b,a-160)*180/Math.PI);
      if(Math.hypot(122-b,a-160)>10)set((deg+360)%360);
    }}/>
  </svg>;
  return <Display graphic={graphic} result={result} note={<div className="lab-values">
      <span style={{color:blue}}>cos θ {trigText(angle,'cos')}</span>
      <span style={{color:orange}}>sen θ {trigText(angle,'sin')}</span>
      <span>tg θ {trigText(angle,'tan')}</span></div>}>
    <Control name="Ângulo θ" min={0} max={360} value={angle} set={set} formatted={angle+'°'}/>
    <Choice name="Ângulos de referência" options={steps.map(n=>n+'°')} current={steps.indexOf(angle)} choose={i=>set(steps[i])}/>
  </Display>;
}

const operations=['A ∪ B','A ∩ B','A − B','B − A','Aᶜ','A △ B'];
const regions=[[1,2,3],[2],[1],[3],[0,3],[1,3]];
export function Venn(){
  const [elements,set]=useState([1,2,0,1,3,2]);
  const [op,O]=useState(1);
  const [selected,S]=useState(0);
  const active=(region:number)=>regions[op].includes(region);
  const change=(i:number,where:number)=>{
    S(i);
    set(elements.map((region,j)=>i===j?where:region));
  };
  const chosen=elements.flatMap((region,i)=>active(region)?[i+1]:[]);
  const counts=range(4).map(region=>elements.filter(r=>r===region).length);
  const result=`${operations[op]} = ${chosen.length?'{'+chosen.join(', ')+'}':'∅'}`;
  const fill=(i:number)=>active(i)?'#a4f7b9':'white';
  const graphic=<svg viewBox="0 0 320 242" role="img" aria-label={result}>
    <rect x={6} y={6} width={308} height={230} stroke={dark} fill={fill(0)}/>
    <text x={16} y={24}>U</text>
    <circle cx={108} cy={116} r={88} fill={fill(1)}/>
    <circle cx={212} cy={116} r={88} fill={fill(3)}/>
    <path fill={fill(2)} d={`M160,${116-Math.sqrt(88**2-52**2)}A88 88 0 0 1 160,${116+Math.sqrt(88**2-52**2)}A88 88 0 0 1 160,${116-Math.sqrt(88**2-52**2)}Z`}/>
    <circle cx={108} cy={116} r={88} fill="none" stroke={blue} strokeWidth={2}/>
    <circle cx={212} cy={116} r={88} fill="none" stroke={orange} strokeWidth={2}/>
    <text x={65} y={27} fill={blue}>A</text>
    <text x={245} y={27} fill={orange}>B</text>
    {elements.map((r,i)=>{
      const pos=elements.slice(0,i).filter(v=>v===r).length;
      const x=r===0?160+(pos-(counts[r]-1)/2)*35:[0,76,160,244][r]+(counts[r]===1?0:pos%2===0?-13:13);
      const y=r===0?219:116+(Math.floor(pos/2)-(Math.ceil(counts[r]/2)-1)/2)*34;
      return <g key={i} cursor="pointer" onClick={()=>change(i,(r+1)%4)}>
        <circle cx={x} cy={y} r={12} fill={selected===i?dark:'white'} stroke={dark} strokeWidth={1.1}/>
        <text x={x} y={y+4.5} textAnchor="middle" fill={selected===i?'white':dark}>{i+1}</text>
      </g>;
    })}
  </svg>;
  return <Display graphic={graphic} result={result}
    note={`|A ∪ B| = |A| + |B| − |A ∩ B| = ${counts[1]+counts[2]} + ${counts[3]+counts[2]} − ${counts[2]} = ${6-counts[0]}.`}>
    <Choice name="Operação" options={operations} current={op} choose={O}/>
    <Control name="Elemento" min={1} max={6} value={selected+1} set={n=>S(n-1)}/>
    <Choice name="Região do elemento" options={['Fora de A e B','Só A','Ambos','Só B']} current={elements[selected]} choose={r=>change(selected,r)}/>
  </Display>;
}

export function Probability(){
  const [a,A]=useState(2),[b,B]=useState(3),[returning,R]=useState(0);
  const n=a+b;
  const colors=[blue,orange], counts=[a,b];
  const next=(i:number,j:number)=>counts[j]-(!returning&&i===j?1:0);
  const total=n-(returning?0:1);
  const denominator=n*total;
  const result=`P(duas azuis) = ${fraction(a*next(0,0),denominator)}`;
  const graphic=<svg viewBox="0 0 320 236" role="img" aria-label={result}>
    <text x={44} y={22}>1º sorteio</text><text x={151} y={22}>2º sorteio</text><text x={259} y={22}>Chance</text>
    {range(2).map(i=>{
      const m=76+i*102;
      return <g key={i}>
        <line x1={18} y1={127} x2={120} y2={m} stroke={colors[i]} strokeWidth={i===0?3:1.6}/>
        <text x={41} y={i===0?91:171} fill={colors[i]}>{counts[i]}/{n}</text>
        {range(2).map(j=>{
          const end=m+(j===0?-24:24);
          return <g key={j}>
            <line x1={120} y1={m} x2={234} y2={end} stroke={colors[j]} strokeWidth={i+j===0?3:1.6}/>
            <text x={160} y={m+(j===0?-23:30)} fill={colors[j]}>{next(i,j)}/{total}</text>
            <circle cx={234} cy={end} r={8} fill={colors[j]}/>
            <text x={279} y={end+4} textAnchor="middle">{fraction(counts[i]*next(i,j),denominator)}</text>
          </g>;
        })}
        <circle cx={120} cy={m} r={9} fill={colors[i]}/>
      </g>;
    })}
    <circle cx={18} cy={127} r={6} fill={dark}/>
  </svg>;
  return <Display graphic={graphic} result={result}
    note={`No caminho superior, multiplicamos ${a}/${n} por ${next(0,0)}/${total}. ${returning?'A urna recupera a composição inicial.':'Na segunda retirada, há uma bola azul a menos.'}`}>
    <Control name="Bolas azuis" min={1} max={8} value={a} set={A} color={blue}/>
    <Control name="Bolas laranjas" min={1} max={8} value={b} set={B} color={orange}/>
    <Choice name="Após cada retirada" options={['Sem reposição','Com reposição']} current={returning} choose={R}/>
  </Display>;
}
