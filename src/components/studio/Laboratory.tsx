import { useLayoutEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { labs, labForSkill, labIds, type LabId } from '../../content/fluency/labs';
import { Recurring } from './Recurring';
import { Fractions } from './labs/Fractions';
import { Derivative, Determinant, Integral, Line, Parabola, Exponential, Statistics } from './labs/Curves';
import { Circle, Probability, Venn } from './labs/Models';
import './Laboratory.css';

function Interactive({id}:{id:LabId}){
  switch(id){
    case 'geratriz':return <Recurring/>;
    case 'afim': return <Line/>;
    case 'vertice': return <Parabola/>;
    case 'exponencial': return <Exponential/>;
    case 'media': return <Statistics/>;
    case 'trig': return <Circle/>;
    case 'conjuntos': return <Venn/>;
    case 'matriz': return <Determinant/>;
    case 'probabilidade': return <Probability/>;
    case 'derivada': return <Derivative/>;
    case 'integral': return <Integral/>;
    default: return <Fractions mode={id}/>;
  }
}

type Change = (id:LabId)=>void;
export function Laboratory({skill,onExperimentChange}:{skill:string;onExperimentChange?:Change}){
  return <Experiment key={skill} initial={labForSkill(skill)} onExperimentChange={onExperimentChange}/>;
}

function Experiment({initial,onExperimentChange}:{initial:LabId;onExperimentChange?:Change}){
  const [id,set]=useState(initial);
  const [version,reset]=useState(0);
  useLayoutEffect(()=>{onExperimentChange?.(id)},[id,onExperimentChange]);
  const entry=labs[id];
  return <section className="studio-lab" aria-label="Laboratório de matemática">
    <div className="lab-top">
      <label>Experimento
        <select value={id} onChange={e=>set(e.target.value as LabId)}>
          {labIds.map(key=><option key={key} value={key}>{labs[key].name}</option>)}
        </select>
      </label>
      <button type="button" aria-label="Reiniciar experimento" title="Reiniciar experimento" onClick={()=>reset(v=>v+1)}>
        <RotateCcw size={17}/><span>Reiniciar</span>
      </button>
    </div>
    <p data-study-question>{entry.prompt}</p>
    <Interactive id={id} key={id+version}/>
    <div className="lab-reading">
      <p><strong>Experimente</strong> {entry.try}</p>
      <details key={id}><summary>Por que funciona?</summary><p>{entry.why}</p></details>
    </div>
  </section>;
}
