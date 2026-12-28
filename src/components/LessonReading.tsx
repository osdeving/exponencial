import {useEffect,useMemo,useRef} from 'react';
import {MarkdownContent} from './MarkdownContent';
import {ReadingModel} from './ReadingModel';
import {Recurring} from './studio/Recurring';
import {readingOutline} from '../lib/readingOutline.mjs';
import {splitReading,sectionUrl,type ReadingSection} from '../lib/reading';
import {coverageLink,readingSources} from '../content/readingSources';
import './LessonReading.css';

function getSection(root:HTMLElement,index:number){
  return root.querySelectorAll<HTMLElement>(':scope > .prose h2, :scope > .prose h3')[index];
}
function visit(target:HTMLElement){
  target.tabIndex=-1;
  target.focus({preventScroll:true});
  target.scrollIntoView({block:'start'});
}

export function LessonReading({content,topic,title,lessonId}:{content:string;topic:string;title:string;lessonId:string}){
  const parts=useMemo(()=>splitReading(content,title),[content,title]);
  const headings:ReadingSection[]=useMemo(()=>readingOutline(content,title).sections,[content,title]);
  const article=useRef<HTMLElement>(null);
  const refs=readingSources(topic);
  useEffect(()=>{
    const params=new URLSearchParams(location.search);
    if(params.get('leitura')!==lessonId||!params.has('secao')||!article.current)return;
    const index=headings.findIndex(s=>s.id===params.get('secao'));
    const target=getSection(article.current,index);
    if(!target)return;
    let cancelled=false;
    // As figuras anteriores à seção e a fonte de títulos alteram sua altura.
    const images=Array.from(article.current.querySelectorAll('img')).filter(img=>
      img.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING);
    const ready=images.map(img=>{img.loading='eager';return img.decode()});
    Promise.allSettled([document.fonts.ready,...ready]).then(()=>{
      if(!cancelled)requestAnimationFrame(()=>{if(!cancelled&&target.isConnected)visit(target)});
    });
    return ()=>{cancelled=true};
  },[lessonId,headings]);
  return <>
    <div className="lesson-index-link"><a href="?indice">Índice da teoria</a></div>
    {headings.length>0&&<details className="lesson-guide">
      <summary>Seções da aula ({headings.length})</summary>
      <ol>{headings.map((heading,i)=><li key={i}>
        <a href={sectionUrl(lessonId,heading.id)} onClick={event=>{
          if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||!article.current)return;
          const target=getSection(article.current,i);
          if(!target)return;
          event.preventDefault();
          event.currentTarget.closest('details')!.open=false;
          if(new URLSearchParams(location.search).get('leitura')===lessonId)
            history.replaceState(history.state,'',event.currentTarget.href);
          visit(target);
        }}><MarkdownContent content={heading.name}/></a>
      </li>)}</ol>
    </details>}
    <article className="lesson-reading" ref={article}>
      {parts.map((part,i)=>{
        if(part.kind==='reading')return <MarkdownContent key={i} content={part.text}/>;
        if(part.kind==='model')return <ReadingModel key={i} mode={part.mode}/>;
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
      <p className="mt-5"><a href={coverageLink(topic)} target="_blank" rel="noopener noreferrer">Comparação do tópico com as referências ↗</a></p>
    </details>}
  </>
}
