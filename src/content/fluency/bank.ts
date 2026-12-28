import { problem as p, type Skill } from '../../lib/fluency';
const bank: Skill[]=[];
let group='Aritmética';
function add(id:string,title:string,build:Skill['build']){bank.push({id,title,group,build})}
const gcd=(a:number,b:number):number=>b===0?a:gcd(b,a%b);
add('soma','Soma e subtração de frações',({a,b,c,d,n})=>{
  const u=b+1,v=u+1+c%4,op=n%2?'+':'−',m=u*v/gcd(u,v);
  return p(`Calcule $\\frac{${a}}{${u}} ${op} \\frac{${d}}{${v}}$.`,'Reescrever as duas frações na mesma unidade',['Operar os denominadores entre si','Inverter a segunda fração'],'O denominador diz o tamanho das partes. Só depois de igualá-lo podemos juntar ou retirar as partes.',
    [`Para usar ${m} como denominador, por quanto multiplicar ${u}?`,`${m}/${u}`,'Complete o fator que falta no produto.'],
    [`Em ${m} avos, qual o novo numerador de $${a}/${u}$?`,`${a}×(${m}/${u})`],
    [`Em ${m} avos, qual o novo numerador de $${d}/${v}$?`,`${d}×(${m}/${v})`],
    ['Qual é o resultado da operação?',`(${a}×${m}/${u}${op}${d}×${m}/${v})/${m}`]);
});
add('divisao','Divisão de frações',({a,b,c,d})=>{
  if(c===d)d++;
  return p(`Calcule $\\frac{${a}}{${b}} \\div \\frac{${c}}{${d}}$.`,'Multiplicar pelo inverso do divisor',['Inverter o dividendo','Multiplicar as duas frações originais'],'Queremos um número que, multiplicado pelo divisor, devolva o dividendo. Para isolar esse número, faça o divisor virar 1.',
    [`Que número multiplicado por $${c}/${d}$ dá 1?`,`${d}/${c}`],
    ['Escreva o valor do quociente.',`(${a}×${d})/(${b}×${c})`,'Multiplique os numeradores entre si. Faça o mesmo com os denominadores.']);
});
add('equivalencia','Frações equivalentes',({a,b,c})=>p(`Escreva $${a}/${b}$ com denominador ${b*c}.`,'Multiplicar os dois termos pelo mesmo fator',['Somar a mesma parcela aos dois termos','Só trocar o denominador'],'Ao multiplicar por uma fração de valor 1, a medida é preservada.',
  ['Qual é o fator de ampliação?',`${b*c}/${b}`],['Qual é o novo numerador?',`${a}×${c}`]));
add('multiplicacao','Produto de frações',({a,b,c,d})=>p(`Tome $${a}/${b}$ de $${c}/${d}$.`,'Multiplicar as duas frações',['Dividir pela primeira fração','Somar as duas medidas'],'Ao subdividir cada parte novamente, as quantidades de divisões se multiplicam.',
  ['Qual é o denominador antes de simplificar?',`${b}×${d}`],['Quanto representa a parte pedida?',`(${a}×${c})/(${b}×${d})`]));
add('sinais','Sinais e precedência',({a,b,c,n})=>p(`Calcule $-${a} ${n%2?'+':'-'} (−${b})\\cdot ${c}$.`,'Calcular o produto com seu sinal',['Efetuar tudo da esquerda para a direita','Ignorar o sinal dentro dos parênteses'],'O produto é um termo inteiro. Se vier depois de uma subtração, some seu oposto.',
  ['Quanto vale o produto dentro da expressão?',`-${b}×${c}`],['Qual é o resultado?',`-${a}${n%2?'+':'-'}(-${b*c})`]));
add('divisores','MDC e MMC',({a,b,c})=>{
  const x=a*c,y=(a+b)*c,g=gcd(x,y);
  return p(`Encontre o MDC e o MMC de ${x} e ${y}.`,'Procurar o maior divisor comum e usar o produto dos dois números',['Tomar sempre o menor número como MDC','Somar os dois números para obter o MMC'],'Na fatoração, o MDC usa o menor expoente comum e o MMC o maior. Somados, dão os expoentes do produto.',
  ['Qual é o MDC?',g,`Um divisor comum também divide a diferença ${y-x}. Tente substituir o maior pela diferença. Aqui o MDC é ${g}.`],
  ['Qual é o MMC?',`${x}×${y}/${g}`]);
});
add('posicao','Valor posicional',({a,b,c,d})=>{const x=a%9+1,y=b%10,z=c%10,w=d%9+1;
  return p(`No número ${x}${y}${w}${z}, calcule a parcela das dezenas e a das unidades de milhar. `,'Multiplicar cada algarismo pela potência de dez da posição',['Somar a posição ao algarismo','Usar o algarismo isolado em qualquer posição'],'Cada mudança de uma casa à esquerda multiplica por dez a unidade de contagem.',
    ['Quanto representam as dezenas?',`${w}×10`],['Quanto representam as unidades de milhar?',`${x}×1000`])});
add('decimais','Decimais e casas',({a,b,c})=>p(`Quanto vale $${a}{,}0${b%10}+${c}{,}${a%10}$?`,'Alinhar as vírgulas e trabalhar com centésimos',['Alinhar os últimos algarismos','Somar as casas decimais como se fossem inteiros independentes'],'Escrever um zero à direita da última casa decimal não altera o valor.',
  ['Escreva a segunda parcela em número de centésimos.',`${c}×100+${a%10}×10`],['Qual é a soma em unidades?',`(${a*100+b%10+c*100+a%10*10})/100`]));
add('razao','Razão e proporcionalidade',({a,b,c})=>p(`${a} metros de tecido custam ${a*b} reais. Quanto custam ${a+c} metros ao mesmo preço por metro?`,'Manter constante o preço por metro',['Manter constante a soma do preço e do comprimento','Usar uma proporção inversa'],'Cada metro adicional aumenta o total pelo mesmo valor.',
  ['Qual é o preço de um metro?',`${a*b}/${a}`],['Quanto custa o novo comprimento?',`${b}×${a+c}`]));
add('porcentagem','Porcentagem e descontos',({a,pick})=>{const k=pick(5,10,15,20,25,30,40);
  return p(`Sobre um preço de ${a*10} reais, aplique desconto de ${k}%.`,'Multiplicar pelo fator que resta após o desconto',['Subtrair a taxa como valor em reais, qualquer que seja o preço','Usar como preço final apenas a parte descontada'],'O preço cheio equivale a 100%. Subtraia a taxa para achar a parte que fica.',
  ['Escreva o fator restante como fração ou decimal.',`(100-${k})/100`],['Qual é o preço final em reais?',`${a*10}×(100-${k})/100`])});
add('potencias','Potências de mesma base',({a,b,c})=>{b=b%5+2;c=c%4+1;
  return p(`Calcule $${a}^{${b}} \\div ${a}^{${c}}$.`,'Subtrair os expoentes na ordem do quociente',['Dividir os expoentes','Multiplicar os expoentes'],'Cada fator do denominador cancela uma cópia da base não nula. Os fatores que sobrarem embaixo correspondem a expoente negativo.',
  ['Qual é o novo expoente?',`${b}-${c}`],['Qual é o valor exato?',`${a}^(${b-c})`])});
add('radicais','Raízes e módulo',({a,b})=>p(`Calcule $\\sqrt{(-${a})^2}+\\sqrt{${b*b}}$.`,'Tomar a raiz principal não negativa',['Recuperar o sinal original de cada base','Somar os radicandos dentro de uma só raiz'],'O número e seu oposto têm o mesmo quadrado. A raiz principal do quadrado é o módulo da base.',
  ['Quanto vale o primeiro radical?',`√(${a*a})`],['Qual é a soma?',`${a}+${b}`]));
group='Álgebra e funções';
add('termos','Termos semelhantes',({a,b,c})=>p(`Reduza $${a}x + ${b} - ${c}x$ e avalie em $x=2$.`,'Colocar x em evidência nos termos que o contêm',['Somar todos os coeficientes e a constante','Multiplicar os dois termos em x'],'A distributividade permite escrever ax − cx como (a − c)x. O termo constante fica separado.',
  ['Qual o coeficiente de x?',`${a}-${c}`],['Qual o valor em x = 2?',`(${a}-${c})×2+${b}`]));
add('linear','Equação de 1º grau',({a,b,c})=>p(`Resolva $${a}x+${b}=${a*c+b}$.`,'Subtrair a constante dos dois membros',['Subtrair a constante só do lado esquerdo','Somar a constante apenas ao lado direito'],'A igualdade é preservada quando fazemos a mesma operação reversível nos dois lados.',
  [`Quanto fica à direita ao isolar $${a}x$?`,`${a*c+b}-${b}`],['Quanto vale x?',`${a*c}/${a}`]));
add('quadrado','Quadrado da soma',({a,b})=>p(`Expanda $(${a}x+${b})^2$.`,'Distribuir cada termo pelos dois da segunda cópia',['Elevar os termos separadamente e só somar os quadrados','Usar a diferença de quadrados'],'O produto cruzado aparece duas vezes, uma em cada ordem.',
  ['Coeficiente do termo em x²',`${a}^2`],['Coeficiente do termo em x',`2×${a}×${b}`],['Termo independente',`${b}^2`]));
add('fator','Fatoração e domínio',({a,b})=>p(`Simplifique $\\frac{x^2-${a*a}}{x-${a}}$ e avalie em $x=${a+b}$.`,'Fatorar a diferença de quadrados e manter a restrição original',['Cancelar o x dentro das diferenças','Incluir todas as entradas após o cancelamento'],'O numerador é o produto da diferença pela soma. Cancelar um fator só vale onde ele é diferente de zero.',
  ['Qual valor de x fica excluído?',a],['Após cancelar, qual valor se obtém na entrada pedida?',`${a+b}+${a}`]));
add('segundo','Equações quadráticas',({a,b})=>{b+=a;return p(`Resolva $x^2-${a+b}x+${a*b}=0$.`,'Procurar dois números com a soma e o produto indicados',['Igualar cada parcela da soma a zero','Dividir tudo por x e descartar o termo constante'],'Ao desenvolver (x − u)(x − v), o coeficiente linear é o oposto da soma das raízes e a constante é o produto.',
  ['Qual a menor raiz?',a,`Experimente os pares de divisores de ${a*b} que somam ${a+b}. O menor termo do par é ${a}.`],['E a maior?',`${a+b}-${a}`])});
add('sistema','Sistemas por eliminação',({a,b})=>p(`Resolva $x+y=${a+b}$ e $x-y=${a-b}$.`,'Somar as equações para eliminar y',['Subtrair as equações para eliminar y','Igualar os dois lados direitos sem verificar os esquerdos'],'Na soma, y e −y se cancelam. Divida o resultado por dois e volte à primeira equação.',
  ['Ao somar, quanto vale 2x?',`${a+b}+(${a-b})`],['Quanto vale x?',`${a*2}/2`],['Quanto vale y?',`${a+b}-${a}`]));
add('afim','Reta por dois pontos',({a,b,c})=>p(`Uma reta passa por $(1,${a+b})$ e $(${1+c},${a*(1+c)+b})$. Ache $m$ e $q$ em $y=mx+q$.`,'Dividir a variação de y pela de x',['Dividir y por x em qualquer ponto','Usar a variação de x dividida pela de y como m'],'Na diferença das duas equações o termo constante desaparece. O restante é m vezes a diferença de x.',
  ['Qual é a inclinação m?',`(${a*(1+c)+b}-${a+b})/${c}`],['Qual é o termo constante q?',`${a+b}-${a}`]));
add('vertice','Vértice da parábola',({a,b})=>p(`Ache o mínimo de $x^2-${2*a}x+${a*a+b}$.`,'Completar o quadrado',['Igualar a constante ao valor mínimo','Tomar o coeficiente linear como abscissa do vértice'],'Somar e subtrair o quadrado da metade do coeficiente linear transforma a expressão num quadrado mais uma constante.',
  ['Qual valor de x zera o quadrado?',`${2*a}/2`],['Qual o mínimo?',`${a*a+b}-${a}^2`]));
add('log','Logaritmos',({a,b})=>{a=a%4+2;b=b%4+2;return p(`Resolva $\\log_{${a}}(x+1)=${b}$.`,'Escrever a potência equivalente',['Multiplicar o expoente pela base','Trocar a base pelo argumento sem mudar a igualdade'],'O logaritmo indica o expoente. A base é positiva e diferente de 1. O argumento precisa ser positivo.',
  ['Quanto vale x + 1?',`${a}^${b}`],['Qual é o valor de x?',`${a**b}-1`])});
add('pa','Progressão aritmética',({a,b,c})=>p(`Numa PA com primeiro termo ${a} e razão ${b}, determine o termo de índice ${c}.`,'Contar os saltos a partir do primeiro termo',['Multiplicar pela razão a cada passo','Dar tantos saltos quanto o índice pedido'],'O primeiro termo já ocupa a posição 1. Cada salto soma a razão e aumenta o índice de uma unidade.',
  ['Quantos saltos há?',`${c}-1`],['Qual é o termo?',`${a}+${c-1}×${b}`]));
add('pg','Progressão geométrica',({a,b,c})=>{b=b%3+2;c=c%5+2;return p(`Em uma PG, $a_1=${a}$ e a razão é ${b}. Determine $a_{${c}}$.`,'Multiplicar pela razão a cada salto',['Adicionar a razão a cada salto','Elevar a razão ao índice completo a partir do primeiro termo'],'Cada avanço de uma posição acrescenta um fator da razão. O termo inicial não consome nenhum fator.',
  ['Qual é o fator acumulado?',`${b}^${c-1}`],['Qual é o termo?',`${a}×${b**(c-1)}`])});
add('matriz','Determinante de ordem dois',({a,b,c,d})=>p(`Calcule o determinante de $\\begin{pmatrix}${a}&${b}\\\\${c}&${d}\\end{pmatrix}$.`,'Subtrair o produto da diagonal secundária do da principal',['Somar os produtos das duas diagonais','Somar os elementos da diagonal principal'],'Os dois termos têm orientações opostas. Trocar as linhas deve inverter o sinal do determinante.',
  ['Quanto dá o produto principal?',`${a}×${d}`],['Quanto dá o determinante?',`${a*d}-${b}×${c}`]));
add('complexo','Números complexos',({a,b,c,d})=>p(`Calcule $(${a}+${b}i)(${c}+${d}i)$.`,'Distribuir os produtos e usar i² = −1',['Multiplicar só as partes reais e só as imaginárias','Usar i² = 1'],'O produto dos dois termos imaginários entra com sinal negativo na parte real. Os cruzados têm um único fator i.',
  ['Qual é a parte real?',`${a}×${c}-${b}×${d}`],['Qual é o coeficiente de i?',`${a}×${d}+${b}×${c}`]));
group='Lógica e conjuntos';
add('conjuntos','União e interseção',({a,b,c})=>p(`Há ${a+c} leitores de A e ${b+c} de B. Desses, ${c} leem ambos. Quantas pessoas leem pelo menos um?`,'Somar os totais e descontar a interseção uma vez',['Somar os totais sem ajustar','Subtrair a interseção duas vezes'],'Somar os tamanhos conta duas vezes cada pessoa em comum. Quem lê ambos deve entrar uma vez na união.',
  ['Quantas leem somente A?',`${a+c}-${c}`],['Quantas leem A ou B, incluindo ambos?',`${a}+${b+c}`]));
add('produto','Produto cartesiano',({a,b})=>p(`Dados conjuntos A e B com ${a} e ${b} elementos, conte os pares ordenados de A × B.`,'Multiplicar os tamanhos',['Somar os tamanhos, mesmo se houver repetição','Dividir o produto por dois porque a ordem é irrelevante'],'Para cada entrada de A existe uma linha inteira de escolhas de B.',
  ['Fixada a primeira entrada, quantos pares há?',b],['Qual é o total de pares?',`${a}×${b}`]));
add('negacao','Negação e contraexemplos',({a,b,c})=>p(`Uma lista de ${a+b} valores contém ${a} maiores que ${c} e os demais iguais a ${c}. Negue “todos os valores são maiores que ${c}”.`,`Existe um valor menor ou igual a ${c}`,[`Todos são menores que ${c}`,`Existe um valor estritamente menor que ${c}`],'Para negar uma afirmação universal basta que uma entrada falhe. A igualdade também viola uma desigualdade estrita.',
  ['Quantas entradas da lista refutam a afirmação original?',`${a+b}-${a}`],['Quantas bastariam para refutá-la?',1]));
add('restos','Resto e quociente',({a,b,c})=>{const r=c%b,n=a*b+r;return p(`Divida ${n} por ${b} nos naturais. Encontre o quociente inteiro e o resto.`,'Tomar o maior múltiplo do divisor que não ultrapassa o dividendo',['Usar sempre o múltiplo estritamente maior','Tomar a parte decimal do quociente como resto inteiro'],'A diferença entre o dividendo e esse múltiplo é não negativa e menor que o divisor. Se fosse maior ou igual, caberia outro grupo.',
  ['Qual o quociente inteiro?',a,`O múltiplo procurado é ${a*b}, formado por ${a} grupos.`],['Qual o resto?',`${n}-${a}×${b}`])});
group='Dados, contagem e finanças';
add('media','Média ponderada',({a,b,c,d})=>{if(a===b)b++;if(c===d)d++;
  return p(`Dois grupos com ${c} e ${d} pessoas têm médias ${a} e ${b}, respectivamente. Ache a média geral.`,'Recuperar os totais de cada grupo e dividir pela população conjunta',['Usar sempre a média simples das duas médias','Dividir a soma das médias pelo número de pessoas'],'A soma das notas de um grupo é sua média vezes a quantidade de pessoas.',
  ['Qual a soma das notas dos dois grupos?',`${a}×${c}+${b}×${d}`],['Qual a média geral?',`${a*c+b*d}/(${c}+${d})`])});
add('dispersao','Variância populacional',({a,b})=>p(`Considere a população formada por ${a}, ${a+b}, ${a+2*b}. Calcule a variância.`,'Usar a média dos desvios ao quadrado',['Usar a soma dos desvios com sinal','Dividir a soma dos quadrados dos desvios por dois'],'O desvio é a diferença para a média. O quadrado evita que sinais contrários se anulem. A população tem três observações.',
  ['Qual a média?',`(${a}+${a+b}+${a+2*b})/3`],['Quanto somam os quadrados dos desvios?',`(-${b})^2+0^2+${b}^2`],['Qual a variância?',`${2*b*b}/3`]));
add('probabilidade','Sorteio sem reposição',({a,b})=>p(`Há ${a} fichas pretas e ${b} brancas. Duas são retiradas ao acaso, uma de cada vez, sem reposição. Qual a probabilidade de duas pretas?`,'Multiplicar a chance inicial pela segunda chance condicionada à primeira preta',['Elevar a chance inicial ao quadrado','Somar as probabilidades das duas retiradas'],'A primeira ficha preta sai do total e também da contagem de pretas. Cada primeira escolha favorável tem o mesmo número de continuações favoráveis.',
  ['Qual a chance de a primeira ser preta?',`${a}/${a+b}`],['Sabendo que a primeira foi preta, qual a chance de a próxima ser preta?',`${a-1}/${a+b-1}`],['Qual a probabilidade das duas?',`(${a}/${a+b})×(${a-1}/${a+b-1})`]));
add('contagem','Combinações e arranjos',({a,n})=>{a+=2;const pair=n%2===0;
  return p(`Entre ${a} pessoas, escolha ${pair?'uma dupla sem cargos':'uma presidente e uma vice, pessoas distintas'}. Quantas escolhas há?`,pair?'Contar pares distintos ordenados e dividir por dois':'Contar os pares distintos mantendo a ordem',[pair?'Contar como diferentes as duas ordens da dupla':'Dividir os pares ordenados por dois','Permitir a mesma pessoa nas duas posições'],'Para a segunda posição sobra uma pessoa a menos. '+(pair?'Cada dupla apareceu duas vezes, em ordens opostas.':'Trocar as posições muda os cargos.'),
  ['Quantas pessoas restam para a segunda escolha?',a-1],['Quantos resultados distintos são pedidos?',`${a}×${a-1}${pair?'/2':''}`])});
add('juros','Regimes de juros',({a,pick,n})=>{const r=pick(2,5,10,15), compound=n%2===1;
  return p(`Um capital de ${a*100} reais rende ${r}% ao mês por dois meses a juros ${compound?'compostos':'simples'}. Qual é o saldo?`,compound?'Aplicar a segunda taxa sobre o saldo atualizado':'Usar o capital inicial como base nos dois meses',[compound?'Calcular as duas parcelas sobre o capital inicial':'Calcular o segundo juro sobre o saldo com juros','Multiplicar a taxa em porcentagem por ela mesma e somar ao capital'],'O primeiro mês coincide nos dois regimes. A base do segundo mês é o que distingue o cálculo.',
  ['Qual o saldo do primeiro mês?',`${a*100}×(1+${r}/100)`],['Qual o saldo após o segundo mês?',compound?`${a*(100+r)}×(1+${r}/100)`:`${a*100}×(1+2×${r}/100)`])});
group='Cálculo e otimização';
add('limite','Limite e cancelamento',({a,b})=>p(`Calcule o limite de $(x^2-${a*a})/(x-${a})$ quando $x$ tende a ${a}.`,'Fatorar e cancelar para entradas vizinhas diferentes do ponto',['Tratar a divisão 0/0 como zero','Concluir que o limite não existe porque o valor no ponto não existe'],'A diferença de quadrados permite cancelar fora do ponto. O limite depende apenas dos valores vizinhos.',
  [`Quanto vale a expressão em $x=${a+b}$?`,`${a+b}+${a}`],['Qual é o limite?',`${a}+${a}`]));
add('derivada','Derivada e taxa instantânea',({a,b,c})=>p(`Ache a inclinação de $f(x)=${a}x^2+${b}x$ em $x=${c}$.`,'Obter o limite das inclinações das secantes',['Calcular somente a altura do gráfico no ponto','Dividir a altura pela abscissa'],'No quociente das diferenças o termo quadrático contribui com a vezes (2x + h). Quando h tende a zero, restam 2ax e a contribuição da parcela linear.',
  ['Quanto vale a contribuição do termo quadrático à derivada nesse ponto?',`2×${a}×${c}`],['Qual a inclinação total?',`${2*a*c}+${b}`]));
add('integral','Integral definida',({a,b,c})=>p(`Calcule $\\int_{0}^{${c}} (${2*a}x+${b})\\,dx$.`,'Avaliar uma primitiva no extremo superior e subtrair seu valor no inferior',['Calcular só a diferença das alturas da reta','Tomar sempre a altura final vezes a largura'],'Uma primitiva da função linear é quadrática. Derive para verificar o fator dois.',
  ['Qual o coeficiente do termo quadrático da primitiva?',`${2*a}/2`],['Qual a integral pedida?',`${a}×${c}^2+${b}×${c}`]));
add('otimo','Otimização linear',({a,b,c})=>p(`Maximize $${c+1}x+${c}y$ para $x,y\\ge0$, $x+y\\le ${a+b}$ e $x\\le ${a}$.`,'Reescrever o objetivo como múltiplo da soma mais x',['Usar o máximo individual de cada variável ao mesmo tempo','Tomar x igual a zero para dar tudo a y'],'Uma unidade de x vale uma unidade a mais que uma de y. Use x até o seu limite e preencha o restante com y.',
  ['Qual y completa a soma quando x atinge o máximo?',`${a+b}-${a}`],['Qual é o máximo do objetivo?',`${c}×${a+b}+${a}`]));
group='Vestibular e concurso';
add('prova-taxa','Duas alterações de preço',({a,pick})=>{const b=pick(10,20,30,40),d=pick(5,10,20,25);
  return p(`Uma livraria reajustou um livro de ${a*10} reais em ${b}%. Na semana seguinte, anunciou um desconto de ${d}% sobre o novo preço. A etiqueta antiga ficou exposta. Ao passar no caixa, em quantos reais o preço final difere do antigo? Indique uma redução com sinal negativo.`,'Aplicar os fatores sucessivos e retirar o preço de referência',['Subtrair as taxas e aplicar a diferença uma vez','Aplicar os dois percentuais ao preço inicial'],'A segunda taxa atua sobre a base já reajustada.',
  ['Qual o valor reajustado?',`${a*10}×(1+${b}/100)`],['Qual o preço no caixa?',`${a*10}×(1+${b}/100)×(1-${d}/100)`],['Qual a variação em reais?',`${a*10}×((1+${b}/100)×(1-${d}/100)-1)`])});
add('prova-grupo','Seleção de representantes',({a,b})=>p(`Um conselho tem ${a} representantes da manhã e ${b} da tarde. Serão sorteadas duas pessoas distintas para assistir a uma sessão. Todas as duplas têm a mesma chance. Qual a probabilidade de que os turnos estejam ambos representados?`,'Contar as duplas mistas e dividir por todas as duplas sem ordem',['Contar duplas mistas sem ordem e dividir pelos pares ordenados','Multiplicar as chances dos turnos supondo reposição'],'Os turnos já distinguem os dois membros de uma dupla mista. Para o total de duplas é necessário eliminar a repetição das duas ordens.',
  ['Quantas duplas mistas existem?',`${a}×${b}`],['Quantas duplas no total?',`${a+b}×${a+b-1}/2`],['Qual a probabilidade pedida?',`${a*b}/(${a+b}×${a+b-1}/2)`]));

import { geometry, geometryTopics } from './geometry';
import { algebra } from './algebra';
import { decimalSkills } from './decimals';
export const skills=[...bank,...decimalSkills,...algebra,...geometry];
const links:Record<string,string>={
  'natural-numbers':'posicao',fractions:'soma','decimal-numbers':'decimais',integers:'sinais','ratio-proportion-percentage':'razao',
  'algebra-foundations':'termos','linear-equations':'linear','linear-systems':'sistema','powers-roots':'potencias','statistics-probability':'media',
  functions:'afim','quadratic-equations':'segundo','fundamentos-aritmetica':'divisao','function-affine':'afim','function-quadratic':'vertice',
  'combinatorics-probability':'contagem','exponential-logarithmic':'log',progressions:'pa','matrices-systems':'matriz',polynomials:'fator',
  'complex-numbers':'complexo','descriptive-statistics':'dispersao','math-finance':'juros',
  'set-01':'negacao','set-02':'conjuntos','set-03':'produto','num-05':'equivalencia','alg-02':'quadrado','alg-03':'fracao-soma','alg-08':'segundo','fun-04':'modulo',
  'cal-01':'limite','cal-02':'derivada','cal-03':'integral','cal-04':'otimo',...geometryTopics,
};
const byLesson:Record<string,string>={
  'fractions-equivalence':'equivalencia','fractions-intro':'equivalencia','natural-numbers-divisibility':'divisores',
  'natural-numbers-operations':'sinais','percentage-intro':'porcentagem','roots-square':'radicais','probability-basics':'probabilidade',
  'roots-chapter-review':'radicais','functions-graphs':'afim','functions-cartesian':'afim','geometric-progression':'pg',
  'polynomials-division':'divisao-polinomial','polynomials-operations':'distributiva','matrices-intro':'matriz-produto',
  'finance-review':'porcentagem','finance-simple':'juros','finance-compound':'juros','counting-principle':'contagem','probability-combinatorics':'probabilidade',
  'descriptive-dispersion':'dispersao','arithmetic-progression':'pa','exponential-function':'exponencial','powers-chapter-review':'potencias',
  'num-05-numeros-racionais-num-05-03':'ciclo-decimal','num-05-numeros-racionais-num-05-04':'geratriz',
  'num-05-numeros-racionais-num-05-07':'soma','num-05-numeros-racionais-num-05-02':'decimais',
  'fundamentos-aritmetica-01':'posicao','fundamentos-aritmetica-02':'sinais','fundamentos-aritmetica-03':'sinais',
  'fundamentos-aritmetica-04':'restos','fundamentos-aritmetica-05':'divisores','fundamentos-aritmetica-06':'equivalencia',
  'fundamentos-aritmetica-08':'potencias','fundamentos-aritmetica-09':'radicais','fundamentos-aritmetica-10':'potencias'
};
export function skillFor(topic:string,lesson:string){
  const explicit=skills.find(s=>s.id===topic);if(!lesson&&explicit)return explicit;
  return skills.find(s=>s.id===(byLesson[lesson]||links[topic]||links[topic.slice(0,6)]||topic))||skills[0];
}
