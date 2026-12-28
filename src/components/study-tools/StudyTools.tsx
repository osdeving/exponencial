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
};

const read = (key: string) => {
  try { return localStorage.getItem(key) || ''; } catch { return ''; }
};

// A folha é montada por questão ou por aula. O mesmo texto serve ao teclado do aparelho
// e aos símbolos matemáticos, inclusive se o aluno alternar entre ambos no meio da frase.
export function StudyTools({scope, answer, onAnswer}: Props) {
  const prefix = 'exponencial:estudo:v1:' + scope;
  const key = prefix + ':texto';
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
  }

  function selectRange(){
    const el=edit.current;
    if(!el)return;
    el.focus({preventScroll:true});
    el.setSelectionRange(last.current.start,last.current.end);
  }

  function insert(symbol: string){
    const r=typeMath({text,...last.current},symbol);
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
    const size = ()=>doc.style.setProperty('--study-height',measured.offsetHeight+'px');
    size();
    const observer=new ResizeObserver(size);
    observer.observe(measured);
    const mainQuestion=document.querySelector<HTMLElement>('[data-study-question]');
    if(mainQuestion && !native){
      const rect=mainQuestion.getBoundingClientRect();
      if(rect.bottom>measured.getBoundingClientRect().top || rect.bottom<60)
        mainQuestion.scrollIntoView({block:'start',behavior:'instant'});
    }
    if(open==='Teclado'&&!native)selectRange();
    else measured.querySelector<HTMLButtonElement>('button[aria-pressed="true"]')?.focus({preventScroll:true});
    window.addEventListener('keydown',handle);
    return ()=>{
      window.removeEventListener('keydown',handle);
      doc.classList.remove('has-study-panel');
      doc.style.removeProperty('--study-height');
      observer.disconnect();
    };
  },[open]);

  const tabs = <div className="study-switch" role="group" aria-label="Ferramentas de estudo">
    {options.map(([name,Icon])=>
      <button type="button" key={name} aria-pressed={open===name} onClick={event=>{
        if(!open)source.current=event.currentTarget;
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
          placeholder="Escreva o raciocínio ou use as ferramentas abaixo." rows={4}/>
      </label>

      {temporary&&<small>Sem espaço para salvar. Copie seu texto antes de sair.</small>}
    </div>}
    {createPortal(open?
      <aside className="study-panel" ref={panel} aria-label="Ferramentas de estudo">
        {tabs}
        {open==='Teclado'&&<>
          <div className="study-edit">
            <textarea aria-label={caption+' no teclado'} ref={edit} value={text} rows={2}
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
          {!native&&<MathKeyboard onKey={insert}/>}
          {temporary&&<small>Sem espaço. As anotações ficam só nesta sessão.</small>}
        </>}
        {open==='Calculadora'&&<Calculator storageKey={prefix+':calc'} onInsert={insert}/>}
        {open==='Rascunho'&&<InkPad storageKey={prefix+':tinta'}/>}
      </aside>:
      <div className="study-dock">{tabs}</div>, document.body)}
  </>;
}
