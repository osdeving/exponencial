import assert from 'node:assert/strict';
import test from 'node:test';
import {existsSync} from 'node:fs';
import {LESSONS} from '../src/content/index.ts';
import {loadLessonContentById} from '../src/content/queries.ts';
import {coverageLink,readingSources} from '../src/content/readingSources.ts';
import {splitReading} from '../src/lib/reading.ts';
import {recurring} from '../src/lib/recurring.ts';
import {decimalSkills} from '../src/content/fluency/decimals.ts';
import {generate} from '../src/lib/fluency.ts';
import {calculate} from '../src/lib/calculator.ts';

test('Leitura mantém a sequência e separa a solução da pergunta',()=>{
  const article='# Título\r\n\r\nAbertura\r\n:::tente\r\nQuestão\r\n:::resposta\r\nProva\r\n:::\r\n:::geratriz\r\n## Final';
  assert.deepEqual(splitReading(article),[
    {kind:'reading',text:'Abertura'}, {kind:'try',question:'Questão',solution:'Prova'},
    {kind:'recurring'}, {kind:'reading',text:'## Final'}
  ]);
  assert.deepEqual(splitReading('## Subseção\n\nTexto','Título'),[{kind:'reading',text:'## Subseção\n\nTexto'}]);
  assert.deepEqual(splitReading('## Fração geratriz\n\nTexto','Fração Geratriz'),[{kind:'reading',text:'Texto'}]);
});

test('Cada aula publicada inclui uma tentativa comentada, ilustrações íntegras e leituras de apoio',async()=>{
  for(const lesson of LESSONS){
    if(lesson.status!=='ready')continue;
    const source=await loadLessonContentById(lesson.id);
    const parts=splitReading(source,lesson.title);
    const exercises=parts.filter(p=>p.kind==='try');
    assert.ok(exercises.length,lesson.id);
    assert.equal(exercises.length,source.match(/^:::tente/gm)?.length,lesson.id);
    for(const part of exercises)assert.ok(part.solution && part.question && part.question!==part.solution,lesson.id);
    assert.doesNotMatch(JSON.stringify(parts),/:::|%%|£/,lesson.id);
    assert.equal(parts.filter(p=>p.kind==='recurring').length,lesson.id.endsWith('num-05-04')?1:0,lesson.id);
    for(const image of source.matchAll(/!\[[^\]]*\]\((\/content-assets\/[^)]+)\)/g)){
      assert.ok(existsSync('public'+image[1]),lesson.id+' '+image[1]);
    }
    const refs=readingSources(lesson.topicId);
    assert.ok(refs.length,lesson.id);
    const page=coverageLink(lesson.topicId).split('/').at(-1);
    assert.ok(existsSync('docs/'+page),lesson.id);
    for(const [name,url] of refs)assert.ok(name && new URL(url).protocol==='https:',lesson.id);
    assert.equal(new Set(refs.map(([,url])=>url)).size,refs.length);
  }
});

test('A fração mínima e a divisão de volta preservam o valor, inclusive em escritas não canônicas',()=>{
  for(const [digits,expected,back] of [
    [['0','2','13'],'211/990',['0','2','13']],
    [['0','','05'],'5/99',['0','','05']],
    [['0','','9'],'1',['1','','']],
    [['0','','0'],'0',['0','','']],
    [['1','24','99'],'5/4',['1','25','']],
    [['0','03','0'],'3/100',['0','03','']],
    [['0','12','12'],'4/33',['0','','12']],
    [['0','','2727'],'3/11',['0','','27']],
    [['12','04','6'],'1807/150',['12','04','6']],
    [['99999','99999','999999'],'100000',['100000','','']]
  ] as [string[],string,string[]][]){
    const r=recurring(digits[0],digits[1],digits[2])!;
    assert.equal(r.fraction,expected);
    assert.deepEqual([r.quotient,r.prefix,r.period],back);
    let rest=BigInt(r.n)%BigInt(r.d);
    for(const row of r.rows){
      assert.equal(BigInt(row.value),10n*rest);
      rest=BigInt(row.rest);
      assert.ok(rest>=0n && rest<BigInt(r.d));
      assert.equal(BigInt(row.value),BigInt(row.digit)*BigInt(r.d)+rest);
    }
  }
  for(const item of [['0','',''],['','','7'],['0','x','3'],['0','123456','5'],['123456','','1'],['0','','1234567']]){
    assert.equal(recurring(item[0],item[1],item[2]),null);
  }
});

test('Dízimas geradas têm período e anteperíodo mínimos e gabarito confirmado por divisão',()=>{
  for(let seed=0;seed<200;seed++)for(let level=0;level<=2;level++){
    const q=generate(decimalSkills[0],seed*2654435761,level);
    const [,whole,prefix,period]=q.prompt.match(/x=(\d+)\{,\}(\d*)\\overline\{(\d+)\}/)!;
    const answers=q.steps.map(step=>calculate(step.expression));
    const [n,d]=answers[4].split('/').map(BigInt);
    assert.equal(answers[0],String(prefix.length));
    assert.equal(answers[1],String(period.length));
    assert.equal(answers[2],String(10**(prefix.length+period.length)-10**prefix.length));
    assert.equal(answers[3],String(Number(whole+prefix+period)-Number(whole+prefix)));
    assert.equal(String(n/d),whole);
    let rest=n%d;
    const seen=new Set<bigint>();
    const digits=prefix+period;
    for(const digit of digits){
      assert.ok(!seen.has(rest));
      seen.add(rest);
      assert.equal(String(10n*rest/d),digit);
      rest=10n*rest%d;
    }
    assert.equal([...seen].indexOf(rest),prefix.length);
    const cycle=generate(decimalSkills[1],seed*2654435761,level);
    const [,a,b]=cycle.prompt.match(/(\d+)\/(\d+)/)!.map(Number);
    const v=10*a, r=v%b;
    assert.deepEqual(cycle.steps.map(step=>Number(calculate(step.expression))),[(v-r)/b,r,10*r,(10*r-(10*r)%b)/b]);
  }
});
