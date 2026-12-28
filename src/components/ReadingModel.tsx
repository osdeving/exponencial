import {useState} from 'react';
import {Fractions} from './studio/labs/Fractions';
import './studio/Laboratory.css';

import type {Model} from '../lib/reading';

function Counters(){
  const [board,set]=useState({positive:2,negative:0});
  const {positive:p,negative:n}=board;
  const [last,note]=useState('O tabuleiro começa com duas fichas positivas.');
  const limit=18;
  function move(dp:number,dn:number,message:string){
    const next={positive:p+dp,negative:n+dn};
    set(next);
    note(message);
  }
  return <div className="counter-model">
    <div className="counter-pieces" aria-hidden>
      {Array.from({length:p+n},(_,i)=><span key={i} data-positive={i<p}>{i<p?'+':'−'}</span>)}
      {p+n===0&&<span>Tabuleiro vazio</span>}
    </div>
    <div aria-live="polite">
      <strong>{p} positivas − {n} negativas = {p-n}</strong>
      <p>{last}</p>
    </div>
    <div className="counter-actions">
      <button onClick={()=>move(1,1,'Um par de opostos vale zero. O saldo foi mantido.')} disabled={p>=limit||n>=limit}>Juntar par nulo</button>
      <button onClick={()=>move(-1,-1,'As duas fichas se anulavam. O saldo foi mantido.')} disabled={!p||!n}>Retirar par nulo</button>
      <button onClick={()=>move(1,0,'Somar 1 aumenta o saldo em uma unidade.')} disabled={p>=limit}>Juntar positiva</button>
      <button onClick={()=>move(0,1,'Somar −1 diminui o saldo em uma unidade.')} disabled={n>=limit}>Juntar negativa</button>
      <button onClick={()=>move(-1,0,'Subtrair 1 diminui o saldo em uma unidade.')} disabled={!p}>Retirar positiva</button>
      <button onClick={()=>move(0,-1,'Subtrair −1 aumenta o saldo em uma unidade.')} disabled={!n}>Retirar negativa</button>
    </div>
    <button onClick={()=>move(2-p,-n,'O tabuleiro voltou às duas fichas iniciais.')}>Recomeçar</button>
  </div>;
}

export function ReadingModel({mode}:{mode:Model}){
  return <section className="studio-lab inline-model" aria-label={mode==='inteiros'?'Fichas com sinal':'Frações na prática'}>
    {mode==='inteiros'?<Counters/>:<Fractions mode={mode}/>}
  </section>;
}
