import {useMemo,useRef} from 'react';
import {MarkdownContent} from './MarkdownContent';
import {Recurring} from './studio/Recurring';
import {splitReading} from '../lib/reading';
import {coverageLink,readingSources} from '../content/readingSources';
import './LessonReading.css';

export function LessonReading({content,topic,title}:{content:string;topic:string;title:string}){
  const parts=useMemo(()=>splitReading(content,title),[content,title]);
  const headings=useMemo(()=>parts.flatMap(part=>part.kind==='reading' ?
    Array.from(part.text.matchAll(/^#{2,3} (.+)$/gm),h=>h[1].trim()) : []),[parts]);
  const article=useRef<HTMLElement>(null);
  const refs=readingSources(topic);
  return <>
    {headings.length>2&&<details className="lesson-guide">
      <summary>Seções da aula ({headings.length})</summary>
      <ol>{headings.map((heading,i)=><li key={i}>
        <button onClick={event=>{
          event.currentTarget.closest('details')!.open=false;
          const target=article.current?.querySelectorAll(':scope > .prose h2, :scope > .prose h3')[i];
          if(target){target.setAttribute('tabindex','-1');(target as HTMLElement).focus({preventScroll:true});target.scrollIntoView({block:'start'});}
        }}><MarkdownContent content={heading}/></button>
      </li>)}</ol>
    </details>}
    <article className="lesson-reading" ref={article}>
      {parts.map((part,i)=>{
        if(part.kind==='reading')return <MarkdownContent key={i} content={part.text}/>;
        if(part.kind==='recurring')return <Recurring key={i}/>;
        return <section key={i} className="read-try">
          <div className="read-flag">Tente resolver</div>
          <MarkdownContent content={part.question}/>
          <details><summary>Conferir o raciocínio</summary>
          <MarkdownContent content={part.solution}/></details>
        </section>
      })}
    </article>
    {refs.length>0&&<details className="lesson-guide sources">
      <summary>Leituras de apoio</summary>
      <p className="text-sm mt-2">Seleção de textos abertos sobre o tópico. Os livros da OpenStax estão em inglês.</p>
      <ul>{refs.map(([book,link])=><li key={link}><a href={link} target="_blank" rel="noopener noreferrer">{book} ↗</a></li>)}</ul>
      <p className="mt-5"><a href={coverageLink(topic)} target="_blank" rel="noopener noreferrer">O que o curso cobre e o que falta estudar ↗</a></p>
    </details>}
  </>
}
