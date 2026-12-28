import assert from 'node:assert/strict';
import test from 'node:test';
import katex from 'katex';
import {checkStep, generate, recordResult} from '../src/lib/fluency.ts';
import {skills,skillFor} from '../src/content/fluency/bank.ts';
import {calculate} from '../src/lib/calculator.ts';
import {exactKey,sessionBlock} from '../src/lib/practiceSet.ts';
import {TOPICS,LESSONS,CANONICAL_SUBSECTIONS} from '../src/content/index.ts';
import {loadLessonContentById,loadQuestionsByLessonId} from '../src/content/queries.ts';

import {unified} from 'unified';
import parse from 'remark-parse';
import remarkMath from 'remark-math';
import gfm from 'remark-gfm';
import type {Node,Parent} from 'unist';
const parser=unified().use(parse).use(gfm).use(remarkMath);
function math(text:string){
  function inspect(node:Node){
    if(node.type==='math'||node.type==='inlineMath')katex.renderToString((node as Node & {value:string}).value,{displayMode:node.type==='math',throwOnError:true,strict:false});
    if('children' in node)(node as Parent).children.forEach(inspect);
  }
  inspect(parser.parse(text));
}

test('Aulas publicadas têm corpo, respostas e vínculos curriculares',async()=>{
  const mapped=new Set(LESSONS.flatMap(l=>l.canonicalIds));
  for(const part of CANONICAL_SUBSECTIONS)for(const item of part.lessons)assert.ok(mapped.has(item.id),item.id);
  const ids=new Set<string>();
  for(const l of LESSONS){
    if(l.status!=='ready')continue;
    const body=await loadLessonContentById(l.id);
    const qs=await loadQuestionsByLessonId(l.id);
    assert.ok(body.length>240&&qs.length>=2,l.id);
    assert.doesNotMatch(body,/Estrutura inicial para|placeholder|scaffoldado|scan oficial|matematica-zero/i);
    try{
      math(body);
      for(const q of qs){
        assert.ok(!ids.has(q.id),q.id); ids.add(q.id);
        assert.ok(q.text.trim()&&(q.answer?.trim()||q.options?.[q.correctAnswer]?.trim()),q.id);
        assert.doesNotMatch(q.answer||'',/gabarito oficial do material-base/i);
        for(const text of [q.text,q.answer,q.explanation,...(q.options||[])])if(text)math(text);
      }
    }catch(e){throw new Error(l.id+' '+String(e))}
  }
});

test('Técnicas, sementes e gabaritos numéricos para cada faixa',()=>{
  assert.equal(new Set(skills.map(s=>s.id)).size,skills.length);
  for(const topic of TOPICS){
    const skill=skillFor(topic.id,'');
    if(topic.id!=='fractions')assert.notEqual(skill.id,'soma',topic.id);
  }
  for(const s of skills)for(const level of [0,1,2]){
    const prompts=new Set<string>();
    for(let i=0;i<60;i++){
      const seed=(i*2654435761)>>>0;
      const q=generate(s,seed,level);
      assert.deepEqual(q,generate(s,seed,level));
      assert.equal(new Set(q.choices).size,q.choices.length);
      assert.equal(q.choices.filter(x=>x===q.method).length,1);
      assert.ok(q.steps.length>=2,s.id);
      if(!i)for(const text of [q.prompt,q.why,...q.choices,...q.steps.map(l=>l.ask)])math(text);
      prompts.add(q.prompt);
      for(const step of q.steps){
        const a=calculate(step.expression);
        assert.equal(checkStep(step,'('+a+')*2/2').kind,'ok');
        assert.equal(checkStep(step,'('+a+')+1').kind,'arithmetic');
      }
    }
    assert.ok(prompts.size>=2,s.id);
  }
});

test('Valor exato, arredondamento e entradas incompletas',()=>{
  assert.equal(exactKey('$\\frac{3}{4}$.'),'3/4');
  assert.equal(exactKey('Vale 3/4.'),null);
  assert.equal(exactKey('3/0'),null);
  const line={ask:'Calcule',expression:'1/3'};
  assert.equal(checkStep(line,'2/6').kind,'ok');
  assert.equal(checkStep(line,'0,333').kind,'arithmetic');
  assert.equal(checkStep(line,'3/0').kind,'syntax');
  assert.equal(checkStep(line,'9'.repeat(220)).kind,'arithmetic');
  assert.match(checkStep(line,'3').text,/inverso/);
  assert.match(checkStep(line,'-1/3').text,/sinal/);
});

test('Ajuste de conta não retira crédito pelo método, dica afeta revisão',()=>{
  const a=recordResult(undefined,false,true,false,0);
  assert.equal(a.direct,1);assert.equal(a.fixed,1);
  const b=recordResult(a,false,false,false,0);
  assert.equal(b.due,3*86400000);
  const c=recordResult(b,false,false,true,0);
  assert.equal(c.direct,2);assert.equal(c.assisted,1);assert.equal(c.due,86400000);
  assert.equal(recordResult(c,true,false,false).direct,2);
});

test('Os blocos percorrem toda a lista antes de repetir uma questão',async()=>{
  const all=await loadQuestionsByLessonId('roots-square');
  const sequence=Array.from({length:Math.ceil(all.length/10)},(_,i)=>sessionBlock(all,10*i)).flat();
  assert.deepEqual(sequence.slice(0,all.length).map(x=>x.id),all.map(q=>q.id));
});
