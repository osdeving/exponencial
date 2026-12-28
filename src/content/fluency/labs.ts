export const labs = {
  geratriz:{
    name:'Fração geratriz',skills:['geratriz','ciclo-decimal'],
    prompt:'Escolha as casas de uma dízima. Preveja quais linhas terão a mesma parte decimal.',
    why:'Se o anteperíodo ocupa m casas e o período ocupa n, multiplicar por 10ᵐ e depois avançar mais n posições deixa exatamente a mesma sequência depois da vírgula nas duas linhas.',
    try:'Compare o período 05 com o período 5. Confira cada resultado pela divisão e observe a ordem dos restos.',
  },
  equivalencia:{
    name:'Frações equivalentes', skills:['equivalencia','porcentagem','decimais','razao','posicao','escala','segmentos','prova-taxa'],
    prompt:'Divida cada pedaço da primeira barra em partes iguais. Quanto da barra continua pintado?',
    why:'Cada parte antiga se transforma em k partes menores. A barra toda passa a ter k vezes mais partes, e o trecho pintado também. É a razão entre essas duas contagens que se conserva.',
    try:'Escreva três quartos em doze avos. Troque o fator por 1 e compare os comprimentos.',
  },
  soma:{
    name:'Soma de frações', skills:['soma','divisores','fracao-soma','restos','resto'],
    prompt:'Some os comprimentos azul e laranja. As duas barras têm a mesma unidade de medida.',
    why:'Um múltiplo comum dos denominadores permite repartir as duas barras em pedaços de mesmo tamanho. Escolhemos o menor para trabalhar com menos divisões. Podemos então contar os pedaços pintados.',
    try:'Some 1/2 e 1/3. Depois troque 1/2 por 2/4. Veja o que muda na contagem e o que acontece com o total.',
  },
  multiplicacao:{
    name:'Produto de frações', skills:['multiplicacao','prisma','cilindro','distributiva','produto','comum','agrupamento'],
    prompt:'Pinte uma parte da largura e outra da altura. A região comum ocupa que fração do retângulo?',
    why:'Cada coluna cruza cada linha uma vez. Multiplicar as duas contagens dá o total de células. Aplicando o mesmo argumento só às colunas e linhas escolhidas, contamos as células da interseção.',
    try:'Tome metade de dois terços. Troque a largura pela altura e veja o que acontece com a área.',
  },
  divisao:{
    name:'Divisão de frações', skills:['divisao','fracao-quociente','fracao-composta','divisao-polinomial'],
    prompt:'Use o segmento laranja como régua. Quantas vezes essa medida cabe no trecho azul?',
    why:'Se uma medida vale c/d da unidade, d dessas medidas cobrem c unidades. Uma unidade contém, portanto, d/c dessas medidas. Para medir a fração a/b, basta tomar a/b desse total.',
    try:'Meça 3/4 com uma régua de 1/2. Depois encurte a régua para 1/4. A faixa azul mudou de comprimento?',
  },
  afim:{
    name:'Inclinação de uma reta', skills:['afim','linear','sistema','pa','sinais','termos','reta','soma-pa','inequacao','funcao-inversa','composicao'],
    prompt:'Deslize o ponto azul pelo eixo vertical. Depois mova o laranja para cima ou para baixo em x = 1. Cada gesto altera um coeficiente.',
    why:'Em y = ax + b, o valor em x = 0 é b. Em x = 1 é a + b. A diferença entre essas ordenadas é a. Para qualquer x, a diferença f(x + 1) − f(x) também vale a.',
    try:'Mantenha b fixo e faça a passar de 2 para −2. Em que ponto as duas retas se encontram?',
  },
  vertice:{
    name:'Vértice de uma parábola', skills:['vertice','segundo','quadrado','fator','radicais','conica','quadrado-diferenca','conjugados','trinomio','raiz-equacao','girard','biquadrada','multiplicidade','otimo'],
    prompt:'Arraste o vértice. Depois troque o sinal de a e observe qual ponto continua no lugar.',
    why:'O quadrado (x − h)² é sempre não negativo e só se anula em x = h. Assim, a expressão a(x − h)² + k assume o valor k no vértice. A posição dos demais pontos depende do sinal de a.',
    try:'Coloque o vértice em (2, −1) e faça a = 1. Compare as ordenadas em x = 1 e x = 3.',
  },
  exponencial:{
    name:'Curva exponencial', skills:['exponencial','pg','soma-pg','log','juros','potencias'],
    prompt:'Escolha a base e desloque o ponto na curva. Quando o expoente aumenta uma unidade, por quanto a altura se multiplica?',
    why:'A igualdade bˣ⁺¹ = b · bˣ expressa o efeito de um passo. Se b > 1, a curva cresce. Se 0 < b < 1, decresce. Com b positiva e diferente de 1, a altura identifica um único expoente. É esse expoente que o logaritmo fornece.',
    try:'Compare as curvas de bases 2 e 1/2 em x = 2 e x = −2. Onde as duas curvas se encontram?',
  },
  trig:{
    name:'Ciclo trigonométrico', skills:['trig','seno','cosseno','tangente','complexo','angulos','radianos','circulo','radiano','quadrante','arco-duplo','ang-inscrito','periodo','setor','poligonos','circunferencia','cordas','pitagoras','norma','reflexao'],
    prompt:'Arraste o ponto pela circunferência de raio 1. As projeções indicam o cosseno e o seno do ângulo.',
    why:'O ponto tem coordenadas (cos θ, sen θ). Sua distância à origem é 1. Aplicando o teorema de Pitágoras às projeções, obtemos cos² θ + sen² θ = 1. Se cos θ = 0, a razão sen θ / cos θ não existe.',
    try:'Compare 30° e 150°. Por que uma projeção troca de sinal e a outra permanece igual?',
  },
  conjuntos:{
    name:'Diagrama de Venn', skills:['conjuntos','conjunto','venn','logica','inclusao','negacao','intervalo-modular'],
    prompt:'Escolha uma operação e toque em um número para mudar sua região. A parte verde representa o resultado.',
    why:'Na união basta pertencer a pelo menos um conjunto. A interseção exige pertencer aos dois. Na soma de |A| com |B|, cada elemento comum foi contado duas vezes. Subtraímos |A ∩ B| para contá-lo uma só vez.',
    try:'Passe todos os elementos comuns para regiões exclusivas. Compare A ∪ B com a diferença simétrica.',
  },
  matriz:{
    name:'Determinante e área', skills:['matriz','determinante','vetores','area','geometria','plano','projecao','vetor','trapezio','matriz-produto'],
    prompt:'Arraste as pontas dos vetores. Os lados opostos do paralelogramo permanecem paralelos.',
    why:'Para u = (a, b) não nulo, o vetor (−b, a) é perpendicular a u e tem o mesmo comprimento. O produto escalar de (−b, a) com v = (c, d) dá ad − bc, isto é, a base vezes a altura com sinal. Se u é nulo, o determinante e a área valem zero.',
    try:'Escolha dois vetores paralelos. Depois inverta a ordem de dois vetores não paralelos e compare os sinais.',
  },
  media:{
    name:'Média e dispersão', skills:['media','dispersao','modulo'],
    prompt:'Mude a altura de uma coluna por vez. A linha tracejada indica a média dos cinco valores.',
    why:'Se repartirmos a soma em cinco parcelas iguais, cada parcela terá o valor da média. Os desvios em relação a ela somam zero. Para medir a dispersão sem que os desvios de sinais opostos se anulem, calculamos a média de seus quadrados. Essa é a variância da população.',
    try:'Comece com cinco valores iguais a 5. Troque um deles por 1 e outro por 9. Compare a média e a variância antes e depois.',
  },
  probabilidade:{
    name:'Sorteios sucessivos', skills:['probabilidade','prob','condicional','bayes','combinacao','arranjo','contagem','permutacao','esperanca','prova-grupo'],
    prompt:'Retire duas bolas de uma urna ao acaso. Compare a chance de obter duas azuis com e sem reposição.',
    why:'Cada bola tem a mesma chance de sair. Para seguir um caminho da árvore, multiplicamos a chance da primeira cor pela chance da segunda, sabendo o resultado da primeira. Sem reposição, a composição da urna muda.',
    try:'Comece com uma única bola azul. Sem reposição, qual caminho se torna impossível após o primeiro sorteio?',
  },
  derivada:{
    name:'Da secante à tangente', skills:['derivada','limites','limite','taxa','cubo'],
    prompt:'No gráfico de y = x², mova o ponto azul e aproxime dele o ponto laranja, pelos dois lados.',
    why:'A diferença (x + h)² − x² vale 2xh + h². Para h diferente de zero, a divisão por h dá 2x + h. Quando h tende a zero, a inclinação tende a 2x. Esse limite define a derivada.',
    try:'Fixe x = 1. Compare h = 0,1 com h = −0,1 e depois faça h chegar a zero.',
  },
  integral:{
    name:'Somas de retângulos', skills:['integral','integrais','soma-riemann'],
    prompt:'Estime a área sob y = x² de 0 a 2. Mude a quantidade de retângulos e a extremidade que determina a altura.',
    why:'A função cresce de 0 a 2. Usar a extremidade esquerda dá uma estimativa por falta, e a direita, por excesso. Na diferença entre as somas, as alturas internas se cancelam. Sobram (4 − 0) × (2/n) = 8/n. Essa diferença tende a zero.',
    try:'Dobre o número de retângulos. A distância entre as duas estimativas também dobra?',
  },
};
export type LabId = keyof typeof labs;
export const labIds = Object.keys(labs) as LabId[];
export function labForSkill(skill:string):LabId {
  return labIds.find(id=>labs[id].skills.includes(skill)) ?? 'equivalencia';
}
