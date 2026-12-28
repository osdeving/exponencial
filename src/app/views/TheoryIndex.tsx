import {useMemo,useState} from 'react';
import {ArrowLeft, ArrowUpRight, Search, X} from 'lucide-react';
import {LESSONS, TOPICS} from '../../content';
import {OUTLINES} from '../../generated/reading-outlines';
import {sectionUrl} from '../../lib/reading';
import {searchText} from '../../lib/readingOutline.mjs';
import './TheoryIndex.css';

const chapters=TOPICS.map(topic=>({
  topic,
  lessons:LESSONS.filter(l=>l.topicId===topic.id && OUTLINES[l.id]).map(lesson=>{
    const outline=OUTLINES[lesson.id];
    const overview=searchText([topic.title,lesson.title,lesson.summary,...lesson.goals,...outline.terms].join(' '));
    const sections=outline.sections.map(s=>({...s, text:searchText(s.name+' '+s.terms.join(' '))}));
    return {lesson, overview, sections};
  })
})).filter(t=>t.lessons.length);

function search(query:string){
  const tokens=searchText(query).split(' ').filter(Boolean);
  // A busca continua aceitando prefixos e encontra "equação" em "equações" e vice-versa.
  const match=(text:string,word:string)=>{
    if(text.includes(word))return true;
    if(word.length<5)return false;
    if(/oes$/.test(word))return text.includes(word.slice(0,-3)+'ao');
    if(/ao$/.test(word))return text.includes(word.slice(0,-2)+'oes');
    if(/ais$/.test(word))return text.includes(word.slice(0,-3)+'al');
    if(/al$/.test(word))return text.includes(word.slice(0,-2)+'ais');
    return word.endsWith('s')&&text.includes(word.slice(0,-1));
  };
  return chapters.map(({topic,lessons})=>({
    topic,
    lessons:lessons.flatMap(({lesson,overview,sections})=>{
      const missing=tokens.filter(w=>!match(overview,w));
      if(!missing.length)return [{lesson,sections}];
      const hits=sections.filter(s=>missing.every(w=>match(s.text,w)));
      return hits.length ? [{lesson,sections:hits}] : [];
    })
  })).filter(t=>t.lessons.length);
}

export default function TheoryIndex(){
  const [query,setQuery]=useState(()=>new URLSearchParams(location.search).get('indice')||'');
  const results=useMemo(()=>search(query),[query]);
  const count=results.reduce((sum,t)=>sum+t.lessons.length,0);
  const change=(q:string)=>{
    const url=new URL(location.href);
    url.searchParams.set('indice',q);
    history.replaceState(history.state,'',url);
    setQuery(q);
  };
  return <main className="theory-index">
    <header>
      <a href="./" className="ti-back"><ArrowLeft size={18}/> Exponencial</a>
      <h1>Índice da teoria</h1>
      <p>Abra uma aula inteira ou vá direto à explicação que procura. Consultar o índice não altera seu progresso.</p>
    </header>
    <div className="ti-tools">
      <label className="ti-query">
        <Search aria-hidden size={22}/>
        <input aria-label="Buscar tópicos, aulas e seções" type="search" placeholder="Busque por assunto, como MDC ou Cauchy" value={query} onChange={e=>change(e.target.value)}/>
        {query&&<button aria-label="Limpar busca" onClick={()=>change('')}><X size={19}/></button>}
      </label>
      <div role="status">{count} {count===1?'aula':'aulas'} em {results.length} {results.length===1?'tópico':'tópicos'}</div>
    </div>
    {!count&&<p className="ti-empty">Nenhuma aula encontrada. Tente uma palavra mais curta ou <button onClick={()=>change('')}>veja todo o índice</button>.</p>}
    {results.map(({topic,lessons})=>
      <details key={topic.id+':'+query} open={!!query.trim()} className="ti-chapter">
        <summary><span>{topic.title}</span><small>{lessons.length} {lessons.length===1?'aula':'aulas'}</small></summary>
        {lessons.map(({lesson,sections})=><section key={lesson.id}>
          <h2><a href={sectionUrl(lesson.id)}>{lesson.title} <ArrowUpRight aria-hidden size={17}/></a></h2>
          <ul>{sections.map(s=><li key={s.id}>
            <a href={sectionUrl(lesson.id,s.id)}>{s.name.replaceAll('`','').replace(/\$([^$]+)\$/g,'$1')}</a>
          </li>)}</ul>
        </section>)}
      </details>
    )}
  </main>;
}
