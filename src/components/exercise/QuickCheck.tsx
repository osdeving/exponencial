import {useState} from 'react';
import {calculate} from '../../lib/calculator';
import {exactKey} from '../../lib/practiceSet';

export function QuickCheck({answer,expected}:{answer:string;expected:string}){
  const [seen,verify]=useState<string|null>(null);
  const key=exactKey(expected);
  if(!key)return null;
  let message='';
  if(seen===answer){
    try{
      const value=calculate(answer);
      message=value===key?'O valor confere. Veja a justificativa para comparar seu método.':
        calculate('-('+value+')')===key?'O módulo confere. Revise o sinal.':'O valor ainda não confere. Você pode refazer a conta sem perder a tentativa.';
    }catch{message='Digite só o valor, como 3/4, 0,75 ou uma expressão numérica.'}
  }
  return <div>
    <button className="brutal-btn bg-white w-full" onClick={()=>verify(answer)}>Conferir valor sem revelar</button>
    {message&&<p role="status" className="mt-4 px-3 py-3 border-l-4 bg-gray-100 text-base">{message}</p>}
  </div>
}
