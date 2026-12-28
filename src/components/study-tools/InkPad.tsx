import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { BookOpen, Download, Search } from 'lucide-react';
import { moveOffset, selectedBox, translate, type Camera } from './ink/geometry';
import { blank, change, isCleared, redo, undo, type History, type Notebook, type Sheet, type Stroke, type Tool } from './ink/notebook';
import { downloadPage } from './ink/paper';
import { loadBook, saveBook } from './ink/storage';
import { Surface, type Viewport } from './ink/Surface';
import { Button, Options, Pages, Selected, Toolbar, type Panel } from './ink/Toolbar';
import './InkPad.css';

const usage: Record<Tool,string> = {
  pen:'Escreva no papel', highlighter:'Marca-texto', eraser:'Toque no traço para apagar',
  ruler:'Arraste para traçar uma reta', select:'Contorne os traços e arraste', pan:'Arraste para mover a folha',
};
const settingsKey = 'exponencial:caneta:v2';
const defaults = { pen:0, width:3.5, marker:5, band:20, penOnly:false };

function readSettings(){
  try {
    const saved = JSON.parse(localStorage.getItem(settingsKey) || 'null');
    if ([saved?.pen, saved?.marker].every(n=>Number.isInteger(n) && n>=0 && n<6)
        && [1.5,2.5,3.5,5,8].includes(saved.width) && [12,20,30,40].includes(saved.band)
        && typeof saved.penOnly==='boolean') return saved as typeof defaults;
  } catch { /* Preferências opcionais. */ }
  return defaults;
}

function Question() {
  const copy = useRef<HTMLDivElement>(null);
  useLayoutEffect(()=>{
    const question = document.querySelector<HTMLElement>('[data-study-question]');
    if (!copy.current || !question) return;
    const clone = question.cloneNode(true) as HTMLElement;
    clone.removeAttribute('data-study-question');
    clone.querySelectorAll('button,input,textarea,select,script').forEach(el=>el.remove());
    clone.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));
    copy.current.replaceChildren(clone);
  },[]);
  return <div className="ink-pad__question" ref={copy}/>;
}

export function InkPad({ storageKey }: { storageKey: string }) {
  return <NotebookView key={storageKey} storageKey={storageKey}/>;
}

function NotebookView({ storageKey }: { storageKey:string }) {
  const [book,setBook] = useState<Notebook | null>(null);
  const [failed,setFailed] = useState(false);
  const [error,setError] = useState('');
  const [unavailable,setUnavailable] = useState(false);
  const [saving,setSaving] = useState(false);
  const revision = useRef(0);
  const [tool,setTool] = useState<Tool>('pen');
  const [panel,setPanel] = useState<Panel>(null);
  const [settings,setSettings] = useState(readSettings);
  const [full,setFull] = useState(false);
  const [question,setQuestion] = useState(false);
  const [selection,select] = useState<Stroke[]>([]);
  const [zoom,setZoom] = useState(1);
  const dialog = useRef<HTMLDialogElement>(null);
  const viewport = useRef<Viewport>(null);
  const [cameras] = useState(()=>new Map<number,Camera>());
  const [pagination,setPagination] = useState(0);
  const notebook = useRef<HTMLElement>(null);
  const placeholder = useRef(260);
  const highlighter = tool === 'highlighter';
  const pen = highlighter ? settings.marker : settings.pen;
  const width = highlighter ? settings.band : settings.width;

  useEffect(()=>{
    let stale = false;
    loadBook(storageKey).then(value=>{ if (!stale) setBook(value); }).catch(()=>{
      if (!stale) {
        setBook({ pages:[blank()],page:0 });
        setFailed(true);
      }
    });
    return ()=>{ stale = true; };
  },[storageKey]);

  useLayoutEffect(()=>{
    const el = dialog.current;
    if (!full || !el) return;
    el.showModal();
    return ()=>el.close();
  },[full]);

  useEffect(()=>{
    const key = (e:KeyboardEvent) => {
      if (e.key === 'Escape' && (panel || selection.length || full)) {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (panel) setPanel(null);
        else if (selection.length) select([]);
        else setFull(false);
      }
      if (!full || !book) return;
      if (e.key === 'Delete' && selection.length) { e.preventDefault(); removeSelected(); }
      if (!(e.ctrlKey || e.metaKey)) return;
      const key = e.key.toLowerCase();
      if (key==='z' || key==='y'){
        e.preventDefault();
        const h = book.pages[book.page];
        apply(key==='y'||e.shiftKey?redo(h):undo(h));
      }
    };
    window.addEventListener('keydown',key,true);
    return ()=>window.removeEventListener('keydown',key,true);
  });

  if (!book) return <div className="ink-pad__loading" role="status">Abrindo o rascunho…</div>;
  const { pages,page } = book;
  const history = pages[page];
  const { sheet } = history;
  const hasQuestion = full && !!document.querySelector('[data-study-question]');

  function persist(value:Notebook) {
    setBook(value);
    setError('');
    if (failed) return; // Preserva o original se o registro não puder ser lido.
    const id = ++revision.current;
    setSaving(true);
    saveBook(storageKey,value)
      .then(()=>{ if (revision.current === id) setUnavailable(false); })
      .catch(()=>{ if (revision.current === id) setUnavailable(true); })
      .finally(()=>{ if (revision.current === id) setSaving(false); });
  }
  function configure(update:Partial<typeof settings>) {
    const next = { ...settings,...update };
    setSettings(next);
    try { localStorage.setItem(settingsKey,JSON.stringify(next)); } catch { /* Mantém a escolha nesta sessão. */ }
  }
  function apply(next:History) {
    if (next===history) return;
    persist({ page,pages:pages.map((h,i)=>i===page?next:h) });
    select([]);
    setPanel(null);
  }
  function draw(next:Sheet) { apply(change(history,next)); }
  function navigate(n:number) {
    const next = n===pages.length ? [...pages,blank(sheet.paper)] : pages;
    persist({ page:n,pages:next });
    select([]);
    setPanel(null);
  }
  function toggle(p:Panel) {
    setPanel(panel===p?null:p);
    if (p==='style' && !['pen','highlighter','ruler'].includes(tool)) {
      select([]);
      setTool('pen');
    }
  }
  function choose(next:Tool){
    setPanel(null);
    setTool(next);
    if (next!=='select') select([]);
  }
  function removeSelected() {
    draw({ ...sheet,strokes:sheet.strokes.filter(s=>!selection.includes(s)) });
  }
  function duplicate(){
    const offset = moveOffset(selectedBox(selection)!,{ x:sheet.width/30,y:sheet.width/30 },sheet);
    const copies = selection.map(stroke=>translate(stroke,offset));
    draw({ ...sheet, strokes:[...sheet.strokes,...copies] });
    select(copies);
  }
  async function exportSheet(){
    if (!viewport.current) return;
    setError('');
    setPanel(null);
    try { await downloadPage(viewport.current.svg,page); }
    catch { setError('Falha ao exportar a imagem'); }
  }
  const message = error || (failed || unavailable ? 'Sem gravação. Exporte em PNG.' : saving ? 'Salvando…' :
      isCleared(history) ? 'Desfazer para restaurar' :
      tool==='pen' && sheet.strokes.length ? 'Salvo neste aparelho' :
      settings.penOnly && tool==='pen' ? 'Use a caneta digital' : usage[tool]);

  const pad = <section ref={notebook} className="ink-pad" aria-label="Rascunho à mão livre">
    {full && <div className="ink-pad__head">
      <strong>Caderno</strong>
      {hasQuestion && <Button label="Enunciado" aria-pressed={question} onClick={()=>setQuestion(!question)}>
        <BookOpen size={16}/>Enunciado
      </Button>}
      <Button label="Baixar página em PNG" onClick={exportSheet}><Download size={17}/>PNG</Button>
    </div>}
    {hasQuestion && question && <Question/>}
    <Toolbar tool={tool} choose={choose} pen={pen}
      undo={history.past.length?()=>apply(undo(history)):undefined}
      redo={history.future.length?()=>apply(redo(history)):undefined}
      page={page} pages={pages.length} navigate={navigate}
      active={panel} toggle={toggle} full={full} expand={()=>{
        if (!full && notebook.current) placeholder.current = notebook.current.offsetHeight;
        setPanel(null);
        setFull(!full);
      }}/>
    <div className="ink-pad__desk">
      <Surface ref={viewport} key={`${pagination}~${page}`} page={page} cameras={cameras} sheet={sheet} tool={tool} pen={pen} width={width}
        penOnly={settings.penOnly} selection={selection} select={select} draw={draw} onZoom={setZoom}/>
      {panel && <div className="ink-pad__veil" onClick={()=>setPanel(null)}/>}
      {panel==='pages' && <Pages pages={pages} page={page} navigate={navigate} close={()=>setPanel(null)}/>}
      {panel && panel!=='pages' && <Options active={panel} toggle={toggle} highlighter={highlighter}
        pen={pen} width={width} setPen={n=>configure(highlighter?{marker:n}:{pen:n})}
        setWidth={n=>configure(highlighter?{band:n}:{width:n})}
        paper={sheet.paper} changePaper={paper=>{ if (paper!==sheet.paper) draw({ ...sheet,paper });setPanel(null); }}
        zoom={zoom} setZoom={value=>viewport.current?.zoom(value)} save={exportSheet}
        clear={sheet.strokes.length?()=>draw({ ...sheet,strokes:[] }):undefined}
        remove={pages.length>1&&!sheet.strokes.length?()=>{
          cameras.clear();
          setPagination(n=>n+1);
          persist({ pages:pages.filter((_,i)=>i!==page),page:Math.min(page,pages.length-2) });
          setPanel(null);
        }:undefined}/>}
    </div>
    <div className="ink-pad__status">
      {selection.length && !error && !failed && !unavailable
        ? <Selected duplicate={duplicate} remove={removeSelected} close={()=>select([])}/>
        : <>
          <label title="Ignorar o contato da mão durante a escrita">
            <input type="checkbox" checked={settings.penOnly} onChange={e=>configure({ penOnly:e.target.checked })}/>
            Só caneta
          </label>
          <span role="status" className={error||failed||unavailable?'ink-pad__warning':undefined}>{message}</span>
        </>}
      <Button label="Ajustar zoom" aria-expanded={panel==='zoom'} onClick={()=>toggle('zoom')}>
        <Search size={14}/>{Math.round(zoom*100)}%
      </Button>
    </div>
  </section>;
  if (!full) return pad;
  return <><div aria-hidden style={{ height:placeholder.current }}/><dialog ref={dialog} className="ink-pad__dialog" aria-label="Caderno em tela cheia"
    onCancel={e=>{e.preventDefault();setFull(false);}}>{pad}</dialog></>;
}
