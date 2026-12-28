import { calculate } from './calculator';

export type Line = { ask: string; expression: string; hint?: string };
export type Exercise = {
  prompt: string;
  method: string;
  choices: string[];
  why: string;
  steps: Line[];
};
export type Context = { a:number;b:number;c:number;d:number; n:number; pick:(...v:number[])=>number; level:number };
export type Skill = { id: string; title: string; group: string; build: (ctx:Context)=>Exercise };
export function problem(prompt:string,right:string,wrong:string[],why:string,...steps:[string,string|number,string?][]):Exercise{
  return {prompt,method:right,choices:[right,...wrong],why,steps:steps.map(([ask,e,hint])=>({ask,expression:String(e),hint}))};
}
export function generate(skill:Skill, seed:number, level=1){
  let s=seed>>>0;
  const rnd=()=>{s=(Math.imul(1664525,s)+1013904223)>>>0;return s/4294967296};
  const max=[6,12,21][level]??12;
  const int=()=>2+Math.floor(rnd()*max);
  const a=int(),b=int(),c=int(),d=int();
  const item=skill.build({a,b,c,d,n:seed,level,pick:(...vs)=>vs[Math.floor(rnd()*vs.length)]});
  for(let i=item.choices.length-1;i>0;i--){
    const j=Math.floor(rnd()*(i+1));
    [item.choices[i],item.choices[j]]=[item.choices[j],item.choices[i]];
  }
  return item;
}
export function checkStep(line:Line,input:string){
  const expected=calculate(line.expression);
  let value:string;
  try{value=calculate(input)}catch(e){return {kind:'syntax' as const, text:(e as Error).message}}
  if(value===expected)return {kind:'ok' as const,text:expected};
  let msg='Reveja só esta conta. A regra que você escolheu continua válida.';
  if(value===calculate('-('+expected+')'))msg='O módulo confere. Revise o sinal.';
  else if(value!=='0'&&expected!=='0'){
    const [numerator,denominator='1']=expected.replace('-','').split('/');
    const reciprocal=(expected.startsWith('-')?'-':'')+denominator+(numerator==='1'?'':'/'+numerator);
    if(value===reciprocal)msg='Você obteve o inverso do valor pedido. Confira a ordem da divisão.';
  }
  return {kind:'arithmetic' as const,text:msg};
}
export type RecordBook = Record<string,SkillRecord>;
export type SkillRecord={ solved:number; direct:number; fixed:number; assisted:number; due:number; level:number };
export const emptyRecord:SkillRecord={solved:0,direct:0,fixed:0,assisted:0,due:0,level:0};
export function recordResult(old=emptyRecord,methodMiss:boolean,adjusted:boolean,helped:boolean,now=Date.now()):SkillRecord{
  const direct=!methodMiss&&!helped;
  const level= Math.max(0,Math.min(5,old.level+(direct?1:-1)));
  return {solved:old.solved+1, direct:old.direct+Number(direct),fixed:old.fixed+Number(adjusted),assisted:old.assisted+Number(helped),
    level, due:now+(direct?[1,1,3,7,14,30][level]:1)*86400000};
}
