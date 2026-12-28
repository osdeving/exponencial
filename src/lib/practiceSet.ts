import { calculate } from './calculator';
import type { Question } from '../types';

export const blockSize=10;

// A lista continua no ponto em que a última sessão salva parou.
export function sessionBlock(all:Question[],start:number){
  if(all.length<=blockSize)return all;
  return Array.from({length:blockSize},(_,i)=>all[(start+i)%all.length]);
}

export function cursorOf(id:string){
  try{
    const offset=Number(localStorage.getItem('exponencial:bloco:'+id));
    return Number.isSafeInteger(offset)&&offset>=0?offset:0;
  }catch{return 0}
}
export function advanceBlock(id:string,total:number){
  if(total<=blockSize)return;
  try{localStorage.setItem('exponencial:bloco:'+id,String((cursorOf(id)+blockSize)%total))}catch{/* O treino continua mesmo sem persistência. */}
}

// A autocorreção só é oferecida se o gabarito for um número ou uma fração isolada.
export function exactKey(answer:string){
  const clean=answer.trim().replace(/\.$/,'').replace(/^\$(.*)\$$/,'$1').replace(/\{,\}/g,',')
    .replace(/^\\d?frac\{(-?\d+)\}\{(\d+)\}$/,'$1/$2');
  if(!/^[−-]?\d+(?:,\d+|\/\d+)?$/.test(clean))return null;
  try{return calculate(clean)}catch{return null}
}
