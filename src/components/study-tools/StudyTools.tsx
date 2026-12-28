import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Calculator as CalcIcon, Keyboard, PencilLine, ChevronDown, TextCursorInput } from 'lucide-react';
import { typeMath } from '../../lib/mathInput';
import { Calculator } from './Calculator';
import { InkPad } from './InkPad';
import { MathKeyboard } from './MathKeyboard';
import './StudyTools.css';

type Tool = 'Teclado' | 'Calculadora' | 'Rascunho';
const options = [['Teclado', Keyboard], ['Calculadora', CalcIcon], ['Rascunho', PencilLine]] as const;
type Props = {
  scope: string;
  answer?: string;
  onAnswer?: (text: string) => void;
  onCheck?: () => void;
  answerKey?: string;
  retry?: boolean;
};

const read = (key: string) => {
  try { return localStorage.getItem(key) || ''; } catch { return ''; }
};

// A folha é montada por questão ou por aula. O mesmo texto serve ao teclado do aparelho
// e aos símbolos matemáticos, inclusive se o aluno alternar entre ambos no meio da frase.
export function StudyTools({scope, answer, onAnswer, onCheck, answerKey, retry}: Props) {
  const prefix = 'exponencial:estudo:v1:' + scope;
  const key = prefix + ':texto' + (answerKey ? ':' + answerKey : '');
  const [saved, setSaved] = useState(()=>read(key));
  const [temporary,setTemporary] = useState(false);
  const [open,setOpen] = useState<Tool|null>(null);
  const [native,setNative] = useState(false);
  const [ready,setReady] = useState(false);
  const panel = useRef<HTMLElement>(null);
  const edit = useRef<HTMLTextAreaElement>(null);
  const inline = useRef<HTMLTextAreaElement>(null);
  const last = useRef({start:saved.length,end:saved.length});
  const source = useRef<HTMLButtonElement|null>(null);
  const text = onAnswer && ready ? answer ?? '' : saved;
  const caption = onAnswer ? 'Sua resposta' : 'Anotações';

  useEffect(()=>{
    if (saved && !answer) onAnswer?.(saved);
    setReady(true);
  },[]);

  function update(value:string){
    setSaved(value);onAnswer?.(value);
    try {
      if(value) localStorage.setItem(key,value); else localStorage.removeItem(key);
      setTemporary(false);
    } catch { setTemporary(true); }
  }

  function select(field: HTMLTextAreaElement){
    last.current = {start:field.selectionStart,end:field.selectionEnd};
    if(open==='Calculadora')setReplaceResult(field.selectionStart===text.length && field.selectionEnd===text.length);
  }

  function selectRange(){
    const el=edit.current;
    if(!el)return;
    el.focus({preventScroll:true});
    el.setSelectionRange(last.current.start,last.current.end);
  }

  const [replaceResult,setReplaceResult] = useState(false);
  const canReplace=!!(onCheck && retry && text && replaceResult);
  function insert(symbol: string, replace = false){
    const r=typeMath({text,...(replace?{start:0,end:text.length}:last.current)},symbol);
    last.current={start:r.start,end:r.end};
    update(r.text);
    setNative(false);
    if (open!=='Teclado')setOpen('Teclado');
    requestAnimationFrame(selectRange);
  }

  function close(){
    setOpen(null);
    requestAnimationFrame(()=>{
      if(inline.current)inline.current.setSelectionRange(last.current.start,last.current.end);
      source.current?.focus({preventScroll:true});
    });
  }

  useLayoutEffect(()=>{
    if(!open || !panel.current)return;
    const handle = (event: KeyboardEvent)=>{if(event.key==='Escape'){event.preventDefault();close()}};
    const doc=document.documentElement;
    doc.classList.add('has-study-panel');
    const measured=panel.current;
    const mainQuestion=document.querySelector<HTMLElement>('[data-study-question]');
    let frame=0;
    const reveal=()=>{
      if(!mainQuestion || doc.querySelector('dialog[open]'))return;
      const whole=mainQuestion.getBoundingClientRect();
      const pane=measured.getBoundingClientRect();
      const top=mainQuestion.closest('.studio')?10:(innerWidth<=740?76:92);
      // Em paisagem o painel fica ao lado da questão. Em telas curtas priorize a pergunta da etapa.
      const bottom=(pane.left>=whole.right-1?innerHeight:pane.top)-10;
      const active=mainQuestion.querySelector('.st-ask');
      const target=active && whole.height>bottom-top ? active.getBoundingClientRect():whole;
      if(target.top<top || target.bottom>bottom)window.scrollBy({top:target.top-top,behavior:'instant'});
    };
    const size=()=>{
      doc.style.setProperty('--study-height',measured.offsetHeight+'px');
      cancelAnimationFrame(frame);
      frame=requestAnimationFrame(reveal);
    };
    size();
    const observer=new ResizeObserver(size);
    observer.observe(measured);
    window.addEventListener('resize',size);
    if(open==='Teclado'&&!native)selectRange();
    else measured.querySelector<HTMLButtonElement>('button[aria-pressed="true"]')?.focus({preventScroll:true});
    window.addEventListener('keydown',handle);
    return ()=>{
      window.removeEventListener('keydown',handle);
      doc.classList.remove('has-study-panel');
      doc.style.removeProperty('--study-height');
      observer.disconnect();
      window.removeEventListener('resize',size);
      cancelAnimationFrame(frame);
    };
  },[open]);

  const tabs = <div className="study-switch" role="group" aria-label="Ferramentas de estudo">
    {options.map(([name,Icon])=>
      <button type="button" key={name} aria-pressed={open===name} onClick={event=>{
        if(!open)source.current=event.currentTarget;
        if(name==='Calculadora'){
          const field=edit.current ?? inline.current;
          if(field && document.activeElement===field)select(field);
          setReplaceResult(last.current.start===text.length && last.current.end===text.length);
        }
        setNative(false);
        setOpen(name);
      }}><Icon size={18}/><span>{name}</span></button>)}
    {open&&<button type="button" className="fold-study" onClick={close} aria-label="Recolher ferramentas"><ChevronDown size={22}/></button>}
  </div>;

  return <>
    {onAnswer&&open!=='Teclado'&&<div className="study-inline">
      <label><span>{caption}</span>
        <textarea ref={inline} value={text} onSelect={e=>select(e.currentTarget)}
          onChange={e=>{update(e.target.value);select(e.currentTarget)}}
          placeholder={onCheck?'Número, fração ou expressão':'Escreva o raciocínio ou use as ferramentas abaixo.'} rows={onCheck?1:4}
          onKeyDown={e=>{if(onCheck&&e.key==='Enter'){e.preventDefault();onCheck()}}}/>
      </label>

      {temporary&&<small>Sem espaço para salvar. Copie seu texto antes de sair.</small>}
    </div>}
    {createPortal(open?
      <aside className="study-panel" data-numeric={!!onCheck && open==='Teclado'} ref={panel} aria-label="Ferramentas de estudo">
        {tabs}
        {open==='Teclado'&&<>
          <div className="study-edit">
            <textarea aria-label={caption+' no teclado'} ref={edit} value={text} rows={onCheck?1:2}
              onKeyDown={e=>{if(onCheck && e.key==='Enter'){e.preventDefault();close();onCheck()}}}
              inputMode={native?'text':'none'} spellCheck={false}
              onSelect={e=>select(e.currentTarget)}
              onChange={e=>{update(e.target.value);select(e.currentTarget)}}
              placeholder={onAnswer?'Escreva a resposta aqui':'Faça suas anotações aqui'}/>
            <button type="button" aria-label={native?'Usar teclado matemático':'Usar teclado do aparelho'}
              title={native?'Símbolos':'Texto'} onClick={()=>{
                edit.current?.blur();
                if(edit.current)edit.current.inputMode=native?'none':'text';
                setNative(!native);
                selectRange();
              }}>{native?<Keyboard size={19}/>:<TextCursorInput size={19}/>}<span>{native?'123':'ABC'}</span></button>
          </div>
          {!native&&<MathKeyboard onKey={insert} numeric={!!onCheck}/>}
          {onCheck&&<button type="button" className="study-check" onClick={()=>{close();onCheck()}}>Conferir etapa</button>}
          {temporary&&<small>Sem espaço. As anotações ficam só nesta sessão.</small>}
        </>}
        {open==='Calculadora'&&<Calculator storageKey={prefix+':calc'} onInsert={value=>insert(value,canReplace)} replace={canReplace} answerMode={!!onCheck}/>}
        {open==='Rascunho'&&<InkPad storageKey={prefix+':tinta'}/>}
      </aside>:
      <div className="study-dock">{tabs}</div>, document.body)}
  </>;
}
