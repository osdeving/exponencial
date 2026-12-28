import {useState} from 'react';
import {recurring} from '../../lib/recurring';
import './Recurring.css';

const examples=[['0','2','13'],['0','','05'],['12','04','6'],['0','24','9']];
function Digits({value:[whole,prefix,block]}:{value:string[]}){
  return <span className="rd-number">{whole}{prefix||block?',':''}{prefix}<span className="rd-period">{block}</span></span>
}
export function Recurring(){
  const [digits,set]=useState(examples[0]);
  const [stage,reveal]=useState(0);
  const [negative,setNegative]=useState(false);
  const [whole,prefix,block]=digits;
  const r=recurring(whole,prefix,block);
  const sign=negative && r?.n!=='0'?'−':'';
  const change=(d:string[])=>{set(d);reveal(0)};
  const multiplier=(k:string)=>k==='1'?'x':k+'x';
  return <section className="rd" aria-label="Da dízima à fração">
    <div className="rd-presets">{examples.map(ex=><button key={ex.join('-')} type="button" aria-pressed={!negative&&digits.join('-')===ex.join('-')} onClick={()=>{setNegative(false);change(ex)}}><Digits value={ex}/></button>)}</div>
    <div className="rd-inputs">{['Parte inteira','Anteperíodo','Período'].map((name,i)=><label key={name}>{name}
      <input aria-label={name} inputMode="numeric" autoComplete="off" aria-describedby="rd-capacity" value={digits[i]} placeholder={i===1?'vazio':'…'} onChange={e=>{
        const value=e.currentTarget.value.replace(/\D/g,'');change(digits.map((old,k)=>i===k?value:old));
      }}/>
    </label>)}</div>
    <label className="rd-sign"><input type="checkbox" checked={negative} onChange={e=>setNegative(e.currentTarget.checked)}/> Número negativo</label>
    <small id="rd-capacity">Até 24 algarismos em cada um dos dois primeiros campos e 32 no período.</small>
    {!r?<p role="status">{whole.length>24||prefix.length>24||block.length>32?'Reduza o número de algarismos. Nenhuma casa foi descartada.':'Preencha a parte inteira e o período com algarismos.'}</p>:<>
      {negative&&<p>Use x para o valor absoluto. A fração procurada é o oposto de x.</p>}
      <div className="rd-current">x = <Digits value={digits}/></div>
      {stage===0&&<p>Que duas linhas terão a mesma parte depois da vírgula? Deixe o anteperíodo vazio se a repetição começar na primeira casa.</p>}
      {stage>=1&&<><p>{prefix.length===0?'Mantenha uma cópia de x como está.':'Desloque a vírgula '+prefix.length+(prefix.length===1?' casa.':' casas.')} Na outra linha, avance mais {block.length} {block.length===1?'casa':'casas'} para passar por um bloco inteiro.</p>
        <div className="rd-equations">
          <span>{multiplier(r.large)}</span><span>=</span><Digits value={[r.right,'',block]}/>
          <span>− {multiplier(r.small)}</span><span>=</span><Digits value={[r.left,'',block]}/>
        </div></>}
      {stage>=2&&<><p>Ao subtrair as duas linhas, o trecho repetido desaparece.</p>
        <div className="rd-line">({r.large} − {r.small})x = {r.right} − {r.left}</div>
        <div className="rd-line">{r.denominator}x = {r.numerator}</div></>}
      {stage>=3&&<><p>{r.gcd==='1'?'O numerador e o denominador já são primos entre si.':'Divida os dois termos por '+r.gcd+'.'}</p>
        <div className="rd-current">x = {r.numerator}/{r.denominator}{r.fraction!==r.numerator+'/'+r.denominator?' = '+r.fraction:''}</div>
        {negative&&<div className="rd-current">−x = {sign}{r.fraction}</div>}</>}
      {stage===4&&<>
        <p>Na divisão de {r.n} por {r.d}, a parte inteira é {r.quotient}. {r.rows.length>0&&'A cada nova casa, o resto anterior é multiplicado por 10.'}</p>
        {r.rows.length>0&&<div className="rd-table"><table><thead><tr><th>Divisão</th><th>Casa</th><th>Resto</th></tr></thead>
          <tbody>{r.rows.map((row,i)=><tr key={i} className={i>=r.repeat?'rd-loop':''}><td>{row.value} ÷ {r.d}</td><td>{row.digit}</td><td>{row.rest}</td></tr>)}</tbody>
        </table></div>}
        <p>{r.repeat===undefined?(block.match(/^9+$/)?'A cauda de noves representa o mesmo valor que a escrita finita abaixo.':'A divisão é exata.'):'O resto '+r.rows.at(-1)?.rest+' reaparece. As casas marcadas voltam a ocorrer na mesma ordem.'}</p>
        <div className="rd-current">{sign}{r.fraction} = {sign}<Digits value={[r.quotient,r.prefix,r.period]}/></div>
      </>}
      <button className="rd-action" type="button" onClick={()=>reveal((stage+1)%5)}>{['Alinhar as casas','Subtrair as linhas','Obter a fração','Conferir pela divisão','Refazer'][stage]}</button>
    </>}
  </section>;
}
