import {problem,type Skill} from '../../lib/fluency';
import {recurring} from '../../lib/recurring';

export const decimalSkills:Skill[]=[
  {id:'geratriz',group:'Aritmética',title:'Fração geratriz',build:({a,b,c,d,level})=>{
    const whole=level===2?String(a):'0';
    const prefix=level===0?'':level===1?String(c%10):String(c%10)+String(b%10);
    // Um bloco duplo precisa de dois algarismos distintos. Se o último
    // coincidisse com o fim do prefixo, a repetição começaria uma casa antes.
    const first=String(d%10);
    const tails=Array.from('0123456789').filter(t=>t!==first&&!prefix.endsWith(t));
    const block=level===0?String(1+(a+b)%8):first+tails[(a+b+d)%tails.length];
    const r=recurring(whole,prefix,block)!;
    const source=`$x=${whole}{,}${prefix}\\overline{${block}}$`;
    return problem(`Obtenha uma fração geratriz de ${source}.`,'Alinhar duas cópias com a mesma parte decimal e subtraí-las',
      ['Interromper a escrita no fim do primeiro bloco','Somar as duas cópias para eliminar a repetição'],
      'Se as casas depois da vírgula são idênticas, a subtração elimina a parte comum. Cada casa deslocada multiplica o número por dez.',
      ['Quantas casas de anteperíodo aparecem depois da vírgula?',prefix.length],
      [`Quantas casas do bloco estão sob a barra em ${source}?`,block.length],
      ['Qual o coeficiente de x depois de subtrair as linhas? Use uma cópia do bloco indicado.',`${r.large}-${r.small}`],
      ['Qual a diferença entre as partes inteiras, da maior para a menor?',`${r.right}-${r.left}`],
      ['Escreva a fração obtida. Pode ser equivalente à forma reduzida.',r.numerator+'/'+r.denominator]);
  }},
  {id:'ciclo-decimal',group:'Aritmética',title:'Restos e repetição decimal',build:({a,pick})=>{
    const divisor=pick(7,11,13,17,19),n=a%(divisor-1)+1;
    const rest=10*n%divisor;
    return problem(`Comece a divisão de $${n}/${divisor}$.`,'Acompanhar os restos para reconhecer a volta de uma divisão',
      ['Parar quando dois algarismos seguidos forem iguais','Arredondar a primeira casa e continuar a partir do arredondamento'],
      'O resto determina o próximo dividendo. Com o mesmo divisor, um resto que retorna produz as mesmas casas seguintes.',
      ['Qual é o primeiro algarismo depois da vírgula?',Math.floor(10*n/divisor),`Divida ${10*n} por ${divisor} e tome a parte inteira.`],
      ['Qual resto ficou depois dessa primeira casa?',`${10*n}-${Math.floor(10*n/divisor)}×${divisor}`],
      ['Qual é o próximo dividendo, depois de baixar um zero?',`${rest}×10`],
      ['Qual é o algarismo da segunda casa?',Math.floor(rest*10/divisor),`Quantas vezes ${divisor} cabe em ${rest*10}?`]);
  }}
];
