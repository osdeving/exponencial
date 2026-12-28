import { articleBody } from './readingOutline.mjs';

export type Model = 'equivalencia'|'soma'|'multiplicacao'|'divisao'|'inteiros';
export type ReadingSection = {id:string; name:string; terms:string[]};
export type Outline = {terms:string[]; sections:ReadingSection[]};

export function sectionUrl(lesson:string,section?:string){
  const query=new URLSearchParams({leitura:lesson});
  if(section)query.set('secao',section);
  return '?'+query;
}

export type ReadingBlock = {kind:'reading';text:string}|{kind:'try';question:string;solution:string}|{kind:'recurring'}|{kind:'model';mode:Model};

export function splitReading(content:string,title='') {
  const source=articleBody(content,title);
  const blocks:ReadingBlock[]=[];
  let start=0;
  function read(to:number){
    const text=source.slice(start,to).trim();
    if(text)blocks.push({kind:'reading',text});
  }
  for(const hit of source.matchAll(/^:::tente[ \t]*\n([\s\S]+?)\n:::resposta[ \t]*\n([\s\S]+?)\n:::[ \t]*$|^:::geratriz[ \t]*$|^:::modelo (inteiros|soma|equivalencia|multiplicacao|divisao)[ \t]*$/gm)){
    read(hit.index);
    if(hit[1])blocks.push({kind:'try',question:hit[1].trim(),solution:hit[2].trim()});
    else if(hit[3])blocks.push({kind:'model',mode:hit[3] as Model});
    else blocks.push({kind:'recurring'});
    start=hit.index+hit[0].length;
  }
  read(source.length);
  return blocks;
}
