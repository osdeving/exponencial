import { useState } from 'react';
import { ArrowLeft, ArrowRight, Delete, CornerDownLeft } from 'lucide-react';

const groups = {
  'Números': [
    '7','8','9','÷','a/b','(', '4','5','6','×','x²',')',
    '1','2','3','−','xⁿ','√', '0',',','.','+','=','%',
  ],
  'Álgebra': [
    'x','y','z','a','b','c', 'n','m','k','π','∆','∞',
    'a/b','xⁿ','√','|x|','log','±','<','>','≤','≥','≠','≈',
  ],
  'Conjuntos': [
    'ℕ','ℤ','ℚ','ℝ','ℂ','∅', '∈','∉','⊂','⊆','∩','∪',
    '∀','∃','∧','∨','¬','⇒','⇔','≡','∣','( )','[ ]','{ }',
  ],
};
const labels: Record<string,string> = {
  '⌫':'Apagar', '←':'Mover à esquerda', '→':'Mover à direita', '↵':'Quebra de linha',
  'a/b':'Fração', 'xⁿ':'Potência', '√':'Raiz quadrada', 'x²':'Ao quadrado',
};
interface Props { onKey: (key:string)=>void; numeric?:boolean }
const numberKeys=[
  '7','8','9','÷','a/b','(',
  '4','5','6','×','x²',')',
  '1','2','3','−','xⁿ','√',
  '0',',','⌫','+','←','→',
];

export function MathKeyboard({onKey,numeric}:Props) {
  const [group,setGroup] = useState<keyof typeof groups>('Números');
  if(numeric)return <div className="math-keys" onPointerDown={event=>event.preventDefault()}>
    <div className="math-grid">
      {numberKeys.map(key=><button key={key} type="button" aria-label={labels[key]??key} onClick={()=>onKey(key)}
        className={['⌫','←','→'].includes(key)?'math-command':undefined}>
        {key==='←'?<ArrowLeft size={18}/>:key==='→'?<ArrowRight size={18}/>:key==='⌫'?<Delete size={19}/>:key}
      </button>)}
    </div>
  </div>;
  return <div className="math-keys" onPointerDown={event=>event.preventDefault()}>
    <div className="math-sets">
      {(Object.keys(groups) as (keyof typeof groups)[]).map(name =>
        <button key={name} type="button" aria-pressed={group===name} onClick={()=>setGroup(name)}>{name}</button>)}
    </div>
    <div className="math-grid">
      {groups[group].map(key=>
        <button type="button" key={key} aria-label={labels[key]??key} onClick={()=>onKey(key)}>{key}</button>)}
      {['←','→','Espaço','↵','⌫'].map((key,i)=>
        <button type="button" key={key} aria-label={labels[key]??key} onClick={()=>onKey(key)}
          className={'math-command'+(key==='Espaço'?' key-space':'')}>
          {[<ArrowLeft size={18}/>,<ArrowRight size={18}/>,'Espaço',<CornerDownLeft size={18}/>,<Delete size={19}/>][i]}
        </button>)}
    </div>
  </div>;
}
