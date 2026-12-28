import {useState, useEffect, useRef, lazy, Suspense} from 'react';
import {ArrowLeft, ArrowRight, Check, Dices, BookOpen, SlidersHorizontal, History, Lightbulb, PenLine} from 'lucide-react';
import {MarkdownContent as MathText} from '../MarkdownContent';
import {StudyTools} from '../study-tools/StudyTools';
import {generate,checkStep,recordResult, type Skill,type RecordBook} from '../../lib/fluency';
import {skills,skillFor} from '../../content/fluency/bank';
import {calculate} from '../../lib/calculator';
import './Studio.css';

const Laboratory=lazy(()=>import('./Laboratory').then(m=>({default:m.Laboratory})));
const storeKey='exponencial:treino:v1';
const groups= [...new Set(skills.map(s=>s.group))];
const exam='Vestibular e concurso';
type Screen='practice'|'lab'|'history'|'exam';
const tabs=[['practice','Treinar',PenLine],['lab','Explorar',SlidersHorizontal],['history','Revisar',History],['exam','Provas',BookOpen]] as const;
const levels=['Pequenos','Médios','Maiores'];
type Round={seed:number; level:number; step:number; methodMiss:boolean; adjusted:boolean; helped:boolean; complete:boolean};
const newRound=(level=0):Round=>({seed:Math.random()*0xffffffff>>>0,level,step:-1,methodMiss:false,adjusted:false,helped:false,complete:false});
function read<T>(name:string,fallback:T){
  try{return JSON.parse(localStorage.getItem(storeKey+name)||'null')??fallback}catch{return fallback}
}
function save(name:string,record:unknown){
  try{localStorage.setItem(storeKey+name,JSON.stringify(record));return true}catch{return false}
}
function resume(skill:Skill){
  const round=read<Round|null>(':'+skill.id,null);
  if(!round||!Number.isSafeInteger(round.seed)||![0,1,2].includes(round.level)||!Number.isSafeInteger(round.step))return newRound();
  const last=generate(skill,round.seed,round.level).steps.length;
  return round.step>=-1 && round.step<=last && (round.step===last)===round.complete ? round : newRound();
}

export default function Studio({initial,onExit}:{initial:{topic:string;lesson:string};onExit:()=>void}){
  const [skill,setSkill]=useState(()=>skillFor(initial.topic||read(':last','soma'),initial.lesson));
  const [experiment,setExperiment]=useState('');
  const [screen,setScreen]=useState<Screen>(skill.group===exam?'exam':'practice');
  const [book,setBook]=useState<RecordBook>(()=>read(':book',{}));
  const [issue,setIssue]=useState(false);
  const [round,setRound]=useState(()=>resume(skill));
  const [input,setInput]=useState('');
  const [feedback,setFeedback]=useState('');
  const [show,setShow]=useState(false);
  const [attempt,setAttempt]=useState('');
  const spot=useRef<HTMLDivElement>(null);
  const feedbackBox=useRef<HTMLDivElement>(null);
  const lastPractice=useRef(skill.group===exam?skills[0]:skill);
  const lastExam=useRef(skill.group===exam?skill:skills.find(s=>s.group===exam)!);
  const {seed,level,step,complete}=round;
  const item=generate(skill,seed,level);
  const line=item.steps[step];
  const stat=book[skill.id];
  const keys=skills.filter(s=>book[s.id]?.solved).sort((a,b)=>book[a.id].due-book[b.id].due);
  const due=keys.filter(s=>book[s.id].due<=Date.now());
  const scope='fluencia:'+skill.id+':'+seed;
  const training=screen==='practice'||screen==='exam';
  useEffect(()=>{
    if(!save(':'+skill.id,round)||!save(':last',skill.id))setIssue(true);
  },[round,skill]);
  function report(message:string){
    setFeedback(message);
    requestAnimationFrame(()=>{
      const el=feedbackBox.current;
      if(!el)return;
      const rect=el.getBoundingClientRect();
      const bottom=(document.querySelector('.study-dock')?.getBoundingClientRect().top ?? innerHeight)-12;
      if(rect.top<10 || rect.bottom>bottom)window.scrollBy({top:rect.top<10?rect.top-10:rect.bottom-bottom,behavior:'instant'});
    });
  }
  function clear(){setFeedback('');setInput('');setAttempt('');setShow(false)}
  function another(s:Skill,previous:Round,nextLevel=previous.level){
    const prompt=generate(s,previous.seed,previous.level).prompt;
    let next=newRound(nextLevel);
    for(let i=0;i<10&&generate(s,next.seed,next.level).prompt===prompt;i++)next=newRound(nextLevel);
    return next;
  }
  function choose(s:Skill,review=false){
    const prior=s.id===skill.id?round:resume(s);
    if(s.id!==skill.id || (review && prior.complete)){
      clear();
      setRound(review && prior.complete ? another(s,prior) : prior);
      setSkill(s);
    }
    if(s.group===exam) lastExam.current=s;
    else lastPractice.current=s;
    setScreen(s.group===exam?'exam':'practice');
  }
  function fresh(nextLevel=level){
    setRound(another(skill,round,nextLevel));clear();
    requestAnimationFrame(()=>spot.current?.scrollIntoView({block:'start'}));
  }
  function changeTab(t:Screen){
    if(t==='exam'&&skill.group!==exam)choose(lastExam.current);
    else if(t==='practice'&&skill.group===exam)choose(lastPractice.current);
    else setScreen(t);
  }
  function decide(choice:string){
    if(choice!==item.method){
      setRound({...round,methodMiss:true});setAttempt(choice);
      report('Essa escolha não justifica a operação em geral. Tente outra regra ou consulte a justificativa.');return;
    }
    clear();setRound({...round,step:0});
  }
  function submit(){
    if(!line||complete)return;
    const check=checkStep(line,input.trim());
    if(check.kind!=='ok'){
      report(check.text);
      if(check.kind==='arithmetic')setRound({...round,adjusted:true});
      return;
    }
    const done=step+1===item.steps.length;
    if(done){
      const updated={...book,[skill.id]:recordResult(stat,round.methodMiss,round.adjusted,round.helped)};
      setBook(updated);if(!save(':book',updated))setIssue(true);
    }
    clear();setRound({...round,step:step+1,complete:done});
    requestAnimationFrame(()=>{if(spot.current && spot.current.getBoundingClientRect().top<0)spot.current.scrollIntoView({block:'start'})});
  }
  const explain=()=>{setShow(true);setRound({...round,helped:true})};
  const missed=round.methodMiss||round.helped;
  return <main className="studio expo-practice">
    <header><button className="st-back" onClick={onExit}><ArrowLeft size={17}/> {initial.lesson?'Voltar à aula':'Início'}</button><strong>EXPONENCIAL</strong></header>
    <nav aria-label="Modos de estudo">{tabs.map(([id,title,Icon])=><button key={id} onClick={()=>changeTab(id)} aria-pressed={screen===id}><Icon size={17}/>{title}{id==='history'&&due.length>0?' ('+due.length+')':''}</button>)}</nav>
    {issue&&<p role="alert">O navegador não permitiu gravar o treino. Os dados desta sessão podem se perder.</p>}
    {screen==='lab'&&<Suspense fallback={<p>Carregando experiências…</p>}>
      <Laboratory skill={skill.id} onExperimentChange={setExperiment}/>
      {experiment&&<StudyTools key={'lab:'+experiment} scope={'laboratorio:'+experiment}/>}
    </Suspense>}
    {screen==='history'&&<section className="st-box">
      <h1>Revisão por assunto</h1>
      <p className="st-note">Uma conta corrigida mantém o crédito pela regra escolhida. Quando você precisa de ajuda ou troca a regra, o assunto volta amanhã. O intervalo aumenta com os acertos independentes.</p>
      {keys.length===0?<p>Resolva um exercício para iniciar seu histórico.</p>:<>
        {due.length>0&&<button className="st-main" onClick={()=>choose(due[0],true)}>Revisar {due[0].title}</button>}
        <p className="st-small">Escolha uma técnica para retomar. Os números abaixo se referem aos exercícios concluídos.</p>
        {keys.map(s=>{const v=book[s.id];return <button key={s.id} className="st-row" onClick={()=>choose(s,true)}>
          <strong>{s.title}</strong><span>Regra sem ajuda {v.direct}/{v.solved} · Com ajuste de conta {v.fixed} · Com consulta {v.assisted}</span>
          <b>{v.due<=Date.now()?'Revisar hoje':'Rever em '+new Date(v.due).toLocaleDateString('pt-BR')}</b>
        </button>})}
      </>}
    </section>}
    {training&&<>
      <div className="st-select">
        <label>{screen==='exam'?'Vestibular e concurso':'Técnica'}
        <select value={skill.id} onChange={e=>choose(skills.find(s=>s.id===e.target.value)!)}>
          {groups.filter(g=>screen==='exam'?g===exam:g!==exam).map(group=><optgroup label={group} key={group}>{skills.filter(s=>s.group===group).map(s=><option key={s.id} value={s.id}>{s.title}</option>)}</optgroup>)}
        </select></label>
        <label>Números<select value={level} onChange={e=>fresh(+e.target.value)}>{levels.map((title,i)=><option key={i} value={i}>{title}</option>)}</select></label>
      </div>
      <div className="st-grid">
        <div className="st-box st-task" ref={spot}>
          <div className="st-top"><strong>{complete?'Exercício concluído':step<0?'Escolha a regra':'Etapa '+(step+1)+' de '+item.steps.length}</strong>
            <button onClick={()=>fresh()}><Dices size={18}/> Outra questão</button></div>
          <div className="st-track">{[item.method,...item.steps].map((_,i)=><span key={i} data-reached={i<=step}/>)}</div>
          <div data-study-question>
            <MathText content={item.prompt} className="st-prompt"/>
            {line&&<MathText className="st-ask" content={line.ask}/>}
          </div>
          <div ref={feedbackBox} aria-live="polite">{feedback&&<p className="st-error">{feedback}</p>}</div>
          {step<0?<>
            <div className="st-options">{item.choices.map((choice,i)=><button key={choice} data-miss={choice===attempt} onClick={()=>decide(choice)}><b>{'ABC'[i]}</b><MathText content={choice}/></button>)}</div>
            <StudyTools key={scope+':notes'} scope={scope}/>
          </>:<>
            {complete&&<div className="st-done" role="status"><Check size={22}/><div><b>{missed?'Concluído com revisão':'Regra aplicada sem ajuda'}</b>
              <p>{round.adjusted?'Você corrigiu uma conta. O ajuste ficou separado da escolha da regra.':'Todas as etapas fecharam.'}</p></div></div>}
            {line&&<>
              <StudyTools key={scope+':'+step} scope={scope} answerKey={'p'+step} answer={input} retry={!!feedback} onAnswer={value=>{setInput(value);setFeedback('')}} onCheck={submit}/>
              <button className="st-main" onClick={submit}>Conferir etapa <ArrowRight size={17}/></button>
            </>}
            <details className="st-proof" open={complete||undefined}><summary><Check size={16}/> {item.method}</summary><MathText content={item.why}/></details>
            {step>0&&<div className="st-work">{item.steps.slice(0,step).map((r,i)=><div key={i}><Check size={16}/><MathText content={r.ask}/><strong>{calculate(r.expression)}</strong></div>)}</div>}
            {complete&&<>
              <StudyTools key={scope+':done'} scope={scope}/>
              <button className="st-main" onClick={()=>fresh()}>Treinar de novo <ArrowRight size={18}/></button>
              <details className="st-proof"><summary>Ver todas as contas</summary>{item.steps.map((s,i)=><p key={i}>{s.expression} = {calculate(s.expression)}</p>)}</details>
            </>}
          </>}
          {!complete&&(show?
            <div className="st-hint">{line?<><b>Confira a conta</b><p>{line.expression} = {calculate(line.expression)}</p>{line.hint&&<MathText content={line.hint}/>}</>:<MathText content={item.why}/>}</div>:
            <button className="st-back" onClick={explain}><Lightbulb size={16}/>{step<0?'Por que essa regra funciona?':'Ver esta conta'}</button>)}
        </div>
        <aside className="st-side">
          <h2>{skill.title}</h2>
          <p>{stat?`Regra sem ajuda em ${stat.direct} de ${stat.solved} exercícios.${stat.fixed?' Contas ajustadas em '+stat.fixed+'.':''}`:'Escolha a regra. Depois resolva uma linha de cada vez.'}</p>
          <p>Você pode escrever frações equivalentes ou uma conta exata, como <b>3/5 + 1/2</b>. A calculadora também insere o resultado.</p>
          <p>Treino livre. As notas das aulas ficam separadas.</p>
          <button className="st-back" onClick={()=>setScreen('lab')}><SlidersHorizontal size={15}/> Abrir laboratório</button>
        </aside>
      </div>
    </>}
  </main>;
}
