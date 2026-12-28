import { type ReactNode, type ButtonHTMLAttributes } from 'react';
import { Check, ChevronLeft, ChevronRight, Copy, Download, Ellipsis, Eraser, FilePlus2, Hand, Highlighter,
  Maximize2, Minimize2, Minus, PenLine, Plus, Redo2, Ruler, Scan, SquareDashedMousePointer, Trash2, Undo2, X } from 'lucide-react';
import { colors, paperLabels, type Tool, type Paper, type History } from './notebook';
import { Mark } from './paper';

export const tools = {
  pen: [PenLine,'Caneta'], highlighter: [Highlighter,'Marca-texto'], eraser: [Eraser,'Borracha por traço'],
  ruler: [Ruler,'Régua'], select: [SquareDashedMousePointer,'Selecionar e mover'], pan: [Hand,'Mover papel'],
} as const;

export type Panel = 'style' | 'paper' | 'zoom' | 'pages' | null;

export function Button({ label,children,...props }:{
  label: string;children: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" title={label} aria-label={label} {...props}>{children}</button>;
}

export function Toolbar({ tool, choose, undo, redo, pen, pages, page, navigate, active, toggle, full, expand }: {
  tool: Tool; choose:(tool:Tool)=>void; pen:number; undo?:()=>void; redo?:()=>void; page:number; pages:number;
  navigate:(page:number)=>void;active:Panel;toggle:(p:Panel)=>void; full:boolean;expand:()=>void;
}) {
  return <div className="ink-pad__tools" role="group" aria-label="Ferramentas de desenho">
    <div className="ink-pad__primary">
      {(Object.keys(tools) as Tool[]).map(t => {
        const [Icon,label] = tools[t];
        return <Button key={t} label={label} aria-pressed={tool===t} onClick={() => choose(t)}>
          <Icon size={19} aria-hidden/>
        </Button>;
      })}
      <Button label="Cor e espessura" aria-expanded={active==='style'} onClick={()=>toggle('style')}>
        <span className="ink-pad__swatch" style={{ background:colors[pen].hex }}/>
      </Button>
      <Button label={full?'Sair da tela cheia':'Tela cheia'} onClick={expand}>
        {full?<Minimize2 size={19}/>:<Maximize2 size={19}/>}
      </Button>
    </div>
    <div className="ink-pad__secondary">
      <Button label="Desfazer" disabled={!undo} onClick={undo}><Undo2 size={19}/></Button>
      <Button label="Refazer" disabled={!redo} onClick={redo}><Redo2 size={19}/></Button>
      <div className="ink-pad__pages">
        <Button label="Folha anterior" disabled={page===0} onClick={()=>navigate(page-1)}><ChevronLeft size={18}/></Button>
        <Button className="ink-pad__index" label={`Folha ${page+1} de ${pages} · Ver todas as folhas`}
          aria-expanded={active==='pages'} onClick={()=>toggle('pages')}>{page+1}/{pages}</Button>
        <Button label="Próxima folha" disabled={page+1===pages} onClick={()=>navigate(page+1)}><ChevronRight size={18}/></Button>
      </div>
      <Button label="Nova folha" onClick={()=>navigate(pages)}><FilePlus2 size={18}/></Button>
      <Button label="Opções da folha" aria-expanded={active==='paper'} onClick={()=>toggle('paper')}>
        <Ellipsis size={21}/><span>Folha</span>
      </Button>
    </div>
  </div>;
}

export function Options({ active, toggle, highlighter, pen, width, setWidth, setPen, paper, changePaper, zoom, setZoom, save, clear, remove }: {
  active:Panel; toggle:(p:Panel)=>void; highlighter:boolean; pen:number; width:number; setWidth:(n:number)=>void;setPen:(n:number)=>void;
  paper:Paper;changePaper:(p:Paper)=>void; zoom:number; setZoom:(value:number|'fit'|'width')=>void;
  save:()=>void;clear?:()=>void;remove?:()=>void;
}) {
  const sizes = highlighter ? [12,20,30,40] : [1.5,2.5,3.5,5,8];
  return <div className="ink-pad__options">
    <div className="ink-pad__heading">
      <strong>{active==='style' ? (highlighter ? 'Marca-texto' : 'Traço') : active==='paper' ? 'Folha' : 'Ampliação'}</strong>
      <Button label="Fechar opções" onClick={()=>toggle(null)}><X size={17}/></Button>
    </div>
    {active==='style'&&<>
      <div className="ink-pad__colors">
        {colors.map(({ name,hex },i)=>
          <Button key={name} label={`Caneta ${name}`} aria-pressed={pen===i} onClick={()=>setPen(i)}>
            <span className="ink-pad__swatch" style={{ background:hex }}>{pen===i&&<Check size={15}/>}</span>
          </Button>)}
      </div>
      <div className="ink-pad__sizes">
        {sizes.map((n,i)=>
          <Button key={n} label={`Espessura ${i+1} de ${sizes.length}`} aria-pressed={n===width} onClick={()=>setWidth(n)}>
            <span style={{ background:colors[pen].hex,height:highlighter?n/2:n }}/>
          </Button>)}
      </div>
    </>}
    {active==='paper'&&<>
      <div className="ink-pad__backgrounds">
        {(Object.keys(paperLabels) as Paper[]).map(kind=>
          <Button key={kind} label={paperLabels[kind]} aria-pressed={paper===kind} onClick={()=>changePaper(kind)}>
            <span data-kind={kind}/>{paperLabels[kind]}
          </Button>)}
      </div>
      <div className="ink-pad__actions">
        <Button label="Exportar folha em PNG" onClick={save}><Download size={18}/>PNG</Button>
        <Button label="Limpar rascunho" onClick={clear} disabled={!clear}><Trash2 size={17}/>Limpar</Button>
        {remove&&<Button label="Remover folha vazia" onClick={remove}>Remover</Button>}
      </div>
    </>}
    {active==='zoom'&&<>
      <div className="ink-pad__zoom">
        <Button label="Diminuir" onClick={()=>setZoom(zoom/1.3)}><Minus size={17}/></Button>
        <span>{Math.round(zoom*100)}%</span>
        <Button label="Ampliar" disabled={zoom>=6} onClick={()=>setZoom(zoom*1.3)}><Plus size={18}/></Button>
        <Button label="Ajustar à largura" onClick={()=>setZoom('width')}>Largura</Button>
        <Button label="Ver folha inteira" onClick={()=>setZoom('fit')}><Scan size={17}/>Folha</Button>
      </div>
      <p>Use dois dedos para mover ou ampliar a folha.</p>
    </>}
  </div>;
}

export function Pages({ pages,page,navigate,close }:{
  pages:History[];page:number;navigate:(n:number)=>void;close:()=>void;
}) {
  return <div className="ink-pad__options ink-pad__directory">
    <div className="ink-pad__heading">
      <strong>Folhas do caderno</strong>
      <Button label="Fechar opções" onClick={close}><X size={17}/></Button>
    </div>
    <div className="ink-pad__thumbnails">
      {pages.map(({sheet},i)=><Button key={i} label={`Ir à folha ${i+1}`} aria-pressed={page===i}
        onClick={()=>navigate(i)}>
        <svg aria-hidden viewBox={`0 0 ${sheet.width} ${sheet.height}`}>
          {sheet.strokes.map((stroke,n)=><Mark key={n} stroke={stroke}/>)}
        </svg>
        {i+1}
      </Button>)}
      <Button label="Adicionar uma folha" onClick={()=>navigate(pages.length)}><Plus size={18}/>Nova</Button>
    </div>
  </div>;
}

export function Selected({ duplicate,remove,close }:{duplicate:()=>void;remove:()=>void;close:()=>void}) {
  return <div className="ink-pad__selection">
    <Button label="Duplicar seleção" onClick={duplicate}><Copy size={15}/>Duplicar</Button>
    <Button label="Apagar seleção" onClick={remove}><Trash2 size={15}/>Apagar</Button>
    <Button label="Desmarcar" onClick={close}><X size={16}/></Button>
  </div>;
}
