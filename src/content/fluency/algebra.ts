import { problem as p, type Skill } from '../../lib/fluency';

export const algebra: Skill[] = [];
function add(id: string, title: string, build: Skill['build']) {
  algebra.push({ id, title, group: 'Álgebra e funções', build });
}

// Nas etapas, os coeficientes são assinados. A regra fica explícita antes da conta.
const math = String.raw;
add('quadrado-diferenca', 'Quadrado da diferença', ({ a, b }) =>
  p(`Desenvolva $(${a}x-${b})^2$.`,
    'Contar dois produtos cruzados de sinal negativo',
    ['Subtrair o quadrado da constante do quadrado do primeiro termo', 'Usar um único produto cruzado'],
    'Cada uma das duas cópias do binômio fornece uma vez o termo negativo no produto cruzado. O produto das duas constantes é positivo.',
    ['Coeficiente de x²', `${a}^2`],
    ['Coeficiente de x, com o sinal', `-2*${a}*${b}`],
    ['Termo constante', `${b}^2`]));

add('conjugados', 'Soma pela diferença', ({ a, b }) =>
  p(`Desenvolva $(${a}x+${b})(${a}x-${b})$.`,
    'Cancelar os produtos cruzados que têm sinais opostos',
    ['Somar os dois quadrados', 'Tomar duas vezes o produto cruzado negativo'],
    'Na distribuição, cada termo linear tem um oposto. O produto das constantes é negativo.',
    ['Coeficiente de x²', `${a}^2`],
    ['Coeficiente de x depois da redução', `${a}*${b}-${b}*${a}`],
    ['Termo independente, com o sinal', `-(${b}^2)`]));

add('cubo', 'Cubo de um binômio', ({ a, b, level, pick }) => {
  const k = level === 0 ? 1 : a % 4 + 2;
  const t = b * pick(-1, 1);
  return p(`Desenvolva $(${k === 1 ? '' : k}x${t > 0 ? '+' : ''}${t})^3$.`,
    'Contar três escolhas para cada tipo de produto misto',
    ['Usar apenas os cubos dos dois termos', 'Tomar dois produtos mistos com coeficiente 2'],
    'Para escolher um termo constante em três fatores há três posições. O mesmo vale para o único termo com x no produto linear.',
    ['Coeficiente de x³', `${k}^3`],
    ['Coeficiente de x²', `3*${k}^2*(${t})`],
    ['Coeficiente de x', `3*${k}*(${t})^2`],
    ['Termo independente', `(${t})^3`]);
});

add('comum', 'Maior fator comum de monômios', ({ a, b, c }) => {
  const k = c % 3 + 2;
  return p(`Fatore $${a*b}x^{${k+1}}-${a*(b+1)}x^{${k}}$ retirando o máximo divisor comum dos monômios em coeficientes inteiros, com sinal positivo.`,
    'Usar o MDC dos coeficientes e o menor expoente de x',
    ['Usar o maior expoente de x', 'Usar o MMC dos coeficientes como divisor comum'],
    'Para dividir ambos os termos, a potência não pode exceder a menor. Os coeficientes são múltiplos consecutivos do fator procurado.',
    ['Coeficiente do fator retirado', `${a*(b+1)}-${a*b}`, 'Depois de extrair a diferença, os dois quocientes são inteiros consecutivos.'],
    ['Expoente de x no fator comum', k],
    ['Termo constante que sobra dentro dos parênteses', `-${a*(b+1)}/${a}`]);
});

add('agrupamento', 'Agrupamento de quatro termos', ({ a, b, c }) => {
  if (a === b) b++;
  return p(`Fatore $x^3-${a}x^2+${b}x-${a*b}$ e avalie em $x=${a+c}$.`,
    'Retirar x² do primeiro par e o coeficiente de x do segundo',
    ['Retirar x de todos os termos', 'Tratar o polinômio como o quadrado de um polinômio linear'],
    'Os dois grupos passam a conter um mesmo binômio linear. Extraia esse binômio e some os fatores que ficaram de fora.',
    ['Qual constante acompanha x no fator linear mônico x + k?', `-${a}`],
    ['Na entrada pedida, quanto vale o fator quadrático mônico?', `${a+c}^2+${b}`],
    ['Quanto vale o produto?', `(${a+c}-${a})*(${a+c}^2+${b})`]);
});

add('trinomio', 'Trinômio com coeficiente líder diferente de um', ({ a, b, c }) => {
  const u = a % 4 + 2;
  const v = u*c + 1;
  return p(`Fatore $${u}x^2+${u*b+v}x+${b*v}$ na forma $(${u}x+m)(x+n)$ com $m,n$ inteiros positivos.`,
    'Separar o termo linear em dois cuja soma dos coeficientes é a dada e o produto é o líder vezes a constante',
    ['Procurar dois números cuja soma seja a constante e cujo produto seja o coeficiente linear', 'Ignorar o coeficiente de x² ao separar o termo linear'],
    'Os coeficientes cruzados são m e o produto do líder por n. Só um deles é divisível pelo líder nesta questão.',
    ['Produto dos dois coeficientes procurados', `${u}*${b*v}`],
    ['Qual o valor de m?', v, `Entre os divisores de ${b*v}, procure o que deixa resto 1 ao dividir por ${u} e atende à soma pedida.`],
    ['Qual o valor de n?', `${b*v}/${v}`]);
});

add('fracao-soma', 'Soma de frações algébricas', ({ a, b, c, d }) => {
  if (a === b) b++;
  return p(math`Some $\frac{${a}}{x-${c}}+\frac{${b}}{x+${d}}$ usando o denominador $(x-${c})(x+${d})$.`,
    'Multiplicar os dois termos de cada fração pelo fator que falta no seu denominador',
    ['Somar numeradores e denominadores separadamente', 'Trocar os denominadores pelo produto sem alterar os numeradores'],
    'As duas frações só podem ser somadas diretamente depois de reescritas na mesma unidade. Conserve as duas restrições.',
    ['Qual é o valor negativo excluído do domínio?', `-${d}`],
    ['Qual é o valor positivo excluído?', c],
    ['Coeficiente de x no novo numerador', `${a}+${b}`],
    ['Termo constante no novo numerador', `${a}*${d}-${b}*${c}`]);
});

add('fracao-quociente', 'Quociente de frações algébricas', ({ a, b, c }) => {
  if (b === c) c++;
  return p(math`Reduza $\frac{${a}}{x-${b}}\div\frac{x+${c}}{x-${b}}$ e avalie em $x=0$.`,
    'Excluir o zero do denominador inicial e o zero do divisor, depois multiplicar pelo inverso',
    ['Conservar apenas a restrição da forma simplificada', 'Multiplicar as duas frações sem inverter o divisor'],
    'Mesmo depois do cancelamento, o denominador original não pode zerar. E a segunda fração precisa representar um número diferente de zero.',
    ['Qual valor anula o denominador inicial?', b],
    ['Em que entrada a segunda fração vale zero?', `-${c}`],
    ['Quanto vale o quociente em zero?', `${a}/${c}`]);
});

add('fracao-composta', 'Fração de frações', ({ a, b, c }) =>
  p(math`Reduza $\frac{1+${a}/x}{1-${b}/x}$ e calcule o resultado em $x=${b+c}$.`,
    'Multiplicar o numerador e o denominador principais por x no domínio original',
    ['Eliminar x apenas das frações internas e deixar os dois termos 1 inalterados', 'Dividir somente as parcelas que contêm x entre si'],
    'O fator x multiplica cada parcela da parte de cima e da parte de baixo. Além de x não poder ser zero, a parte de baixo precisa ser não nula.',
    ['Além de zero, qual entrada fica excluída?', b],
    ['No ponto pedido, quanto vale o numerador após multiplicar por x?', `${b+c}+${a}`],
    ['E a fração inteira?', `(${b+c}+${a})/(${b+c}-${b})`]));

add('distributiva', 'Equação com parênteses e frações', ({ a, b, c, d }) =>
  p(math`Resolva $\frac{${a}(x-${b})}{${c}}=${d}$.`,
    'Multiplicar ambos os membros pelo denominador antes de desfazer o fator externo',
    ['Eliminar o denominador apenas do lado esquerdo', 'Distribuir o fator externo somente sobre x'],
    'A multiplicação pelo denominador é reversível. Como o fator externo é não nulo, podemos em seguida dividir os dois lados por ele.',
    [`Quanto vale $${a}(x-${b})$?`, `${c}*${d}`],
    [`Quanto vale $x-${b}$?`, `${c}*${d}/${a}`],
    ['Qual é a solução?', `${c}*${d}/${a}+${b}`]));

add('inequacao', 'Inequação com fator negativo', ({ a, b, c }) =>
  p(math`Resolva $${a}-${b}x\le ${a+c}$ e encontre o menor inteiro que satisfaz a desigualdade.`,
    'Subtrair a constante de ambos os lados e inverter a desigualdade ao dividir pelo coeficiente negativo',
    ['Subtrair a constante apenas do lado esquerdo', 'Conservar o sentido ao dividir pelo coeficiente negativo'],
    'A multiplicação por um número negativo troca a ordem na reta. A extremidade está incluída porque o sinal permite igualdade.',
    [`Qual o membro direito após subtrair ${a}?`, `${a+c}-${a}`],
    ['Qual é a extremidade do intervalo de soluções?', `-${c}/${b}`],
    ['Qual o menor inteiro permitido?', Math.ceil(-c/b), 'Procure o primeiro inteiro na extremidade ou à direita dela.']));

add('modulo', 'Equação modular', ({ a, b, c }) =>
  p(`Resolva $|${a}x-${b}|=${c}$.`,
    'Igualar a expressão interna ao número indicado e também ao seu oposto',
    ['Aceitar apenas o caso em que a expressão interna é positiva', 'Tomar separadamente os módulos dos dois termos e somá-los'],
    'O valor pedido é estritamente positivo. Há exatamente dois pontos nessa distância da origem.',
    ['Qual o menor valor de x?', `(${b}-${c})/${a}`],
    ['Qual o maior?', `(${b}+${c})/${a}`]));

add('intervalo-modular', 'Distância e intervalo', ({ a, b, c }) =>
  p(math`Descreva os reais que satisfazem $|${a}x+${b}|\le ${c}$.`,
    'Colocar a expressão entre o limite negativo e o positivo, incluindo ambos',
    ['Procurar valores do lado de fora do intervalo', 'Impor somente o limite superior à expressão interna'],
    'As duas condições valem ao mesmo tempo. Subtraia a constante nos três membros e divida pelo coeficiente positivo.',
    ['Extremo esquerdo do intervalo', `(-${c}-${b})/${a}`],
    ['Extremo direito', `(${c}-${b})/${a}`],
    ['Comprimento do intervalo', `2*${c}/${a}`]));

add('raiz-equacao', 'Equação irracional e candidato estranho', ({ a, b }) => {
  const r = b % 5 + 2;
  return p(math`Resolva $\sqrt{x+${r*(r-1)+a}}=x+${a}$. Use $t=x+${a}$.`,
    'Exigir que t seja não negativo e só então elevar ao quadrado',
    ['Aceitar os dois candidatos da equação quadrática sem conferência', 'Substituir a raiz da soma pela soma das raízes'],
    'A raiz quadrada real é não negativa. Com a troca de variável o quadrado da igualdade dá uma equação com duas raízes de sinais opostos.',
    ['Escreva o inteiro k em $t^2-t-k=0$.', `${r*(r-1)+a}-${a}`],
    ['Qual é o único valor de t admissível?', r, 'Procure dois inteiros consecutivos cujo produto seja k. O maior é a raiz positiva.'],
    ['Retorne à variável x.', `${r}-${a}`]);
});

add('biquadrada', 'Equação biquadrada', ({ a, b }) => {
  const r = a % 5 + 2, k = r*r + b;
  return p(`Resolva $x^4+${b}x^2-${k*r*r}=0$ nos reais.`,
    'Substituir x² por uma variável não negativa',
    ['Substituir x² por uma variável e conservar apenas o valor negativo', 'Supor que só a raiz quadrada positiva fornece uma solução'],
    'O produto das raízes da equação auxiliar é negativo. Só o valor positivo pode ser um quadrado real, e ele produz duas raízes opostas.',
    ['Qual o valor negativo da variável auxiliar?', -k, `Procure dois fatores inteiros positivos de ${k*r*r} cuja diferença seja ${b}. O maior fornece a raiz negativa em módulo.`],
    ['Qual o valor admissível de x²?', `${k}-${b}`],
    ['Qual é a menor solução real para x?', `-√(${r*r})`],
    ['E a maior solução?', `√(${r*r})`]);
});

add('girard', 'Relações de Girard', ({ a, b, c }) => {
  const s = a+b+c, t = a*b + b*c + a*c;
  return p(`Se $u,v,w$ são as raízes de $x^3-${s}x^2+${t}x-${a*b*c}=0$, calcule $u^2+v^2+w^2$ com as multiplicidades.`,
    'Elevar a soma das raízes ao quadrado e descontar duas vezes os produtos dois a dois',
    ['Tomar o quadrado da soma das raízes', 'Somar os quadrados dos coeficientes do polinômio'],
    'Ao desenvolver o produto dos três fatores lineares, o coeficiente quadrático é o oposto da soma e o coeficiente linear é a soma dos produtos dois a dois.',
    ['Quanto vale $u+v+w$?', s],
    ['Quanto vale $uv+vw+wu$?', t],
    ['Qual a soma dos três quadrados?', `${s}^2-2*${t}`]);
});

add('funcao-inversa', 'Função inversa', ({ a, b, c }) =>
  p(math`Para $f(x)=${a}x+${b}$ em $\mathbb R$, determine $f^{-1}(${a*c+b})$.`,
    'Desfazer primeiro a adição e depois a multiplicação',
    ['Calcular o inverso multiplicativo da saída de f', 'Dividir pelo coeficiente de x e só depois subtrair a constante inteira'],
    'O argumento da inversa é uma saída de f. Para recuperar a entrada, desfaça as operações na ordem contrária.',
    [`Qual o resultado após retirar ${b} da saída?`, `${a*c+b}-${b}`],
    ['Qual a entrada recuperada?', `${a*c}/${a}`]));

add('composicao', 'Composição de funções', ({ a, b, c, d }) => {
  c = 2 + c % 5;
  return p(math`Se $f(x)=${a}x+${b}$ e $g(x)=x^2+${c}$, calcule $(g\circ f)(${d})$.`,
    'Aplicar f e usar a saída inteira como entrada de g',
    ['Aplicar g e depois f', 'Somar os valores das funções na entrada dada'],
    'A composição pedida é g(f(x)). O quadrado em g atinge toda a expressão fornecida por f.',
    [`Quanto vale $f(${d})$?`, `${a}*${d}+${b}`],
    ['Qual a saída da composição?', `(${a}*${d}+${b})^2+${c}`]);
});

add('exponencial', 'Inequação exponencial decrescente', ({ a, b, c }) => {
  const u = a % 4 + 2, k = c % 4 + 2;
  return p(math`Resolva $(1/${u})^{x-${b}}\ge 1/${u**k}$.`,
    'Usar a mesma base fracionária e inverter a ordem ao comparar os expoentes',
    ['Comparar os expoentes na mesma ordem, pois a base é positiva', 'Subtrair os denominadores para encontrar o expoente'],
    'A base está estritamente entre zero e um. Cada aumento do expoente diminui o valor da potência.',
    [`Com a base $1/${u}$, qual o expoente do lado direito?`, k],
    ['Qual é o maior valor real permitido para x?', `${k}+${b}`]);
});

add('divisao-polinomial', 'Divisão por fator linear', ({ a, b, c }) =>
  p(`Divida $x^3+${a}x^2+${c}$ por $x-${b}$ usando Briot-Ruffini.`,
    'Manter o zero no lugar do coeficiente linear e usar a raiz do divisor',
    ['Omitir o zero e usar só os três coeficientes escritos', 'Usar o termo constante do divisor com o sinal que aparece no enunciado'],
    'A divisão por um polinômio mônico de grau um reduz o grau em uma unidade. Em cada coluna, some ao coeficiente o resultado anterior multiplicado pela raiz.',
    ['Após baixar o 1, qual o coeficiente linear do quociente?', `${a}+${b}`],
    ['Qual o termo constante do quociente?', `(${a}+${b})*${b}`],
    ['E o resto?', `(${a}+${b})*${b}^2+${c}`]));

add('resto', 'Teorema do resto', ({ a, b, c }) =>
  p(`Qual o resto de $P(x)=${a}x^3-${b}$ na divisão por $x+${c}$?`,
    'Avaliar P na raiz do divisor',
    ['Avaliar P na constante positiva do divisor', 'Usar o termo independente de P como resto'],
    'Na igualdade entre dividendo e produto do quociente pelo divisor mais o resto, a raiz do divisor anula o produto. O resto é uma constante.',
    ['Qual é a raiz do divisor?', -c],
    ['Qual o resto?', `${a}*(-${c})^3-${b}`]));

add('multiplicidade', 'Raízes e multiplicidade', ({ a, b, c, d }) => {
  const u = c % 4 + 2, v = d % 4 + 2;
  return p(`Em $P(x)=(x-${a})^{${u}}(x^2-${a*a})^{${v}}(x+${a+b})$, determine as multiplicidades de $${a}$ e $-${a}$.`,
    'Fatorar a diferença de quadrados e somar os expoentes de cada fator repetido',
    ['Contar só os fatores que já aparecem escritos na forma linear', 'Multiplicar os expoentes ao reunir fatores de mesma base'],
    'A diferença de quadrados possui os dois fatores lineares procurados. O último fator tem outra raiz e não contribui para nenhuma das duas.',
    [`Qual a multiplicidade de ${a}?`, `${u}+${v}`],
    [`Qual a multiplicidade de −${a}?`, v]);
});

add('matriz-produto', 'Linha por coluna', ({ a, b, c, d }) =>
  p(math`Calcule a primeira coordenada de $\begin{pmatrix}${a}&${b}\\0&1\end{pmatrix}\begin{pmatrix}${c}\\${d}\end{pmatrix}$.`,
    'Fazer o produto da primeira linha pela coluna e somar as parcelas',
    ['Multiplicar a segunda linha pela coluna e tomar o resultado como primeira saída', 'Multiplicar a primeira entrada da linha pela primeira da coluna e encerrar'],
    'A primeira linha descreve o peso de cada coordenada na primeira saída. Ambas entram na soma.',
    ['Qual a contribuição da primeira coordenada?', `${a}*${c}`],
    ['Qual a primeira saída?', `${a}*${c}+${b}*${d}`]));

add('soma-pa', 'Soma de uma PA', ({ a, b, c }) => {
  const n = c + 2;
  return p(`Uma PA começa em ${a} e tem razão ${b}. Some os primeiros ${n} termos.`,
    'Multiplicar a média do primeiro e do último termo pela quantidade de termos',
    ['Multiplicar apenas o último termo pela quantidade de termos', 'Multiplicar o primeiro termo pela razão elevada à quantidade de termos'],
    'A soma de cada par de termos igualmente afastados dos extremos é constante. Escrever uma segunda cópia da lista em ordem inversa justifica a divisão por dois.',
    [`Qual o termo da posição ${n}?`, `${a}+(${n}-1)*${b}`],
    ['Qual a média dos extremos?', `(${a}+${a+(n-1)*b})/2`],
    ['Qual a soma?', `${n}*(${a}+${a+(n-1)*b})/2`]);
});

add('soma-pg', 'Soma de uma PG finita', ({ a, b, c }) => {
  const q = b % 3 + 2, n = c % 4 + 3;
  return p(`Some os primeiros ${n} termos de uma PG de primeiro termo ${a} e razão ${q}.`,
    'Multiplicar a soma pela razão e subtrair a soma original',
    ['Multiplicar a média dos extremos pelo número de termos', 'Aplicar a fórmula da soma infinita mesmo com razão maior que um'],
    'A diferença cancela todos os termos intermediários. Sobram o termo seguinte ao último da lista e o oposto do primeiro.',
    [`Qual o termo na posição ${n+1}?`, `${a}*${q}^${n}`],
    [`Se S é a soma, quanto vale ${q}S − S?`, `${a}*${q}^${n}-${a}`],
    ['Quanto vale S?', `${a}*(${q}^${n}-1)/(${q}-1)`]);
});
