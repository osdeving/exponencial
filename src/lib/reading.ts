export type ReadingBlock = {kind:'reading';text:string}|{kind:'try';question:string;solution:string}|{kind:'recurring'};

export function splitReading(content:string,title='') {
  // O título do cabeçalho já faz parte da página. Alguns textos antigos usam
  // nível 2 como título. Mantenha os subtítulos de nível 2 que trazem informação.
  const source=content.replace(/\r/g,'').trim().replace(/^(#{1,2}) ([^\n]*)\n+/, (match,level:string,first:string)=>
    level==='#'||first.trim().localeCompare(title,'pt-BR',{sensitivity:'accent'})===0 ? '' : match
  ).trim();
  const blocks:ReadingBlock[]=[];
  let start=0;
  function read(to:number){
    const text=source.slice(start,to).trim();
    if(text)blocks.push({kind:'reading',text});
  }
  for(const hit of source.matchAll(/^:::tente[ \t]*\n([\s\S]+?)\n:::resposta[ \t]*\n([\s\S]+?)\n:::[ \t]*$|^:::geratriz[ \t]*$/gm)){
    read(hit.index);
    if(hit[1])blocks.push({kind:'try',question:hit[1].trim(),solution:hit[2].trim()});
    else blocks.push({kind:'recurring'});
    start=hit.index+hit[0].length;
  }
  read(source.length);
  return blocks;
}
