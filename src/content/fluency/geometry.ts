import { problem as p, type Skill, type Context } from '../../lib/fluency';

export const geometry: Skill[] = [];
let group = 'Geometria plana';
function add(id: string, title: string, build: Skill['build']) {
  geometry.push({ id, title, group, build });
}

// Famílias pitagóricas. A calculadora só recebe raízes de quadrados perfeitos.
function legs({a, pick}: Context) {
  const [x, y, r] = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]][pick(0, 1, 2, 3)];
  return [x*a, y*a, r*a];
}

add('segmentos', 'Ordem dos pontos', ({a,b,c}) => {
  const x = -a, y = b, z = b+c;
  return p(`Na reta numérica, $A=${x}$, $C=${z}$ e $B=${y}$. Ache a distância de A a C passando por B.`,
    'Somar os dois trechos porque B está entre A e C',
    ['Subtrair o trecho BC do comprimento de AB', 'Somar AB com a distância direta AC'],
    'A ordem das coordenadas é A, B, C. Os dois trechos cobrem todo o caminho, sem repetir nenhum pedaço.',
    ['Quanto mede AB?', `${y}-(${x})`],
    ['Quanto mede BC?', `${z}-${y}`],
    ['Quanto mede AC?', `${y-x}+${z-y}`]);
});

add('angulos', 'Ângulos do triângulo', ({a,b}) => {
  const x=20+2*a, y=25+2*b;
  return p(`Dois ângulos internos de um triângulo medem $${x}^\\circ$ e $${y}^\\circ$. Ache o terceiro.`,
    'Retirar da meia-volta os dois ângulos conhecidos',
    ['Completar uma volta inteira', 'Subtrair o menor ângulo do maior'],
    'Trace por um vértice uma paralela ao lado oposto. Os dois ângulos transportados e o ângulo desse vértice formam uma meia-volta.',
    ['Qual a soma conhecida em graus?', `${x}+${y}`],
    ['Quantos graus faltam?', `180-${x+y}`]);
});

add('poligonos', 'Triangulação de um polígono', ({a}) => {
  const n=a+3;
  return p(`Quanto mede cada ângulo interno de um polígono regular convexo de ${n} lados?`,
    'Dividir a soma dos ângulos internos pelo número de vértices',
    ['Dividir a volta completa pelo número de vértices', 'Tomar a soma de todos os ângulos como um ângulo só'],
    'As diagonais que saem de um vértice recortam dois triângulos a menos que o número de lados. A regularidade garante ângulos iguais.',
    ['Quantos triângulos surgem a partir de um vértice?', `${n}-2`],
    ['Qual a soma dos ângulos internos, em graus?', `180*${n-2}`],
    ['Qual a medida de um deles em graus? Use fração se preciso.', `180*${n-2}/${n}`]);
});

add('trapezio', 'Bases e altura do trapézio', ({a,b,c}) =>
  p(`Um trapézio tem bases ${a} e ${a+b} e altura ${c}. Calcule a área.`,
    'Multiplicar a média das bases pela altura',
    ['Multiplicar a soma das bases pela altura', 'Multiplicar só a base maior pela altura'],
    'Duas cópias viradas uma em relação à outra formam um paralelogramo de base igual à soma das bases. Cada peça ocupa a metade.',
    ['Quanto mede a base da figura duplicada?', `${a}+${a+b}`],
    ['Qual a área de uma peça?', `${2*a+b}*${c}/2`]));

add('escala', 'Semelhança e áreas', ({a,b,c}) =>
  p(`Ao ampliar um retângulo, um lado passa de ${a} para ${a*c}. O outro media ${b}. Ache a nova área.`,
    'Aplicar o mesmo fator aos dois lados',
    ['Aplicar o fator em um único lado', 'Dividir os dois lados pelo fator de ampliação'],
    'Os comprimentos correspondentes são proporcionais. A área usa o produto de dois comprimentos.',
    ['Qual o fator de ampliação?', `${a*c}/${a}`],
    ['Qual o comprimento do outro lado ampliado?', `${b}*${c}`],
    ['Qual a área após ampliar?', `${a*c}*${b*c}`]));

add('pitagoras', 'O cateto que falta', ctx => {
  const [x,,r]=legs(ctx);
  return p(`A hipotenusa mede ${r} e um cateto mede ${x}. Ache o comprimento do outro cateto.`,
    'Subtrair o quadrado do cateto do quadrado da hipotenusa e extrair a raiz',
    ['Somar os quadrados e extrair a raiz', 'Subtrair os comprimentos diretamente'],
    'A hipotenusa já é conhecida. O quadrado dela reúne os dois quadrados dos catetos.',
    ['Quanto vale o quadrado do cateto desconhecido?', `${r}^2-${x}^2`],
    ['Qual é a medida desse cateto?', `sqrt(${r*r-x*x})`]);
});

add('cordas', 'Raio, distância e corda', ctx => {
  const [,d,r]=legs(ctx);
  return p(`Uma corda está a ${d} unidades do centro de uma circunferência de raio ${r}. Ache seu comprimento.`,
    'Usar Pitágoras para achar meia corda e depois duplicar',
    ['Tratar o raio como comprimento da corda inteira', 'Subtrair a distância do raio e tomar o resultado como corda'],
    'Os dois extremos equidistam do centro. A perpendicular que parte dele encontra a corda no meio.',
    ['Qual é o quadrado da meia corda?', `${r}^2-${d}^2`],
    ['Quanto mede a corda inteira?', `2*sqrt(${r*r-d*d})`]);
});

add('setor', 'Área de um setor', ({a,pick}) => {
  const angle=pick(30,45,60,90,120,135,150,180,225,270,300);
  const radius=a+1;
  return p(`Um setor tem raio ${radius} e ângulo $${angle}^\\circ$. Escreva sua área como $k\\pi$.`,
    'Tomar a fração da volta sobre a área do disco',
    ['Tomar a fração da volta sobre o comprimento da borda', 'Dividir o ângulo por 180 para obter a fração da volta'],
    'Setores com ângulos centrais iguais num mesmo disco têm áreas iguais. A volta inteira corresponde a 360 graus.',
    ['Qual é a fração da volta?', `${angle}/360`],
    ['Qual é o coeficiente $k$, sem o fator $\\pi$?', `${radius}^2*${angle}/360`]);
});

add('reflexao', 'Reflexão em uma reta vertical', ({a,b,c}) =>
  p(`Reflita $P=(${a+b},${c})$ na reta $x=${a}$. Ache a abscissa da imagem.`,
    'Transferir para a esquerda a distância que separa P do espelho',
    ['Trocar o sinal da abscissa de P', 'Manter a abscissa e inverter a ordenada'],
    'O espelho fica no meio das abscissas do ponto e de sua imagem. A ordenada fica fixa.',
    ['Qual é a distância horizontal de P à reta?', `${a+b}-${a}`],
    ['Qual é a nova abscissa?', `${a}-${b}`]));

group='Geometria espacial';

add('prisma', 'Volume do prisma triangular', ({a,b,c}) =>
  p(`A base triangular de um prisma tem base ${a} e altura ${b}. Os planos das bases distam ${c}. Ache o volume.`,
    'Multiplicar a área do triângulo pela distância entre as bases',
    ['Usar o volume do paralelepípedo sem dividir por dois', 'Dividir o volume do prisma por três como numa pirâmide'],
    'Cada corte paralelo à base tem a mesma área triangular. Os cortes ocupam toda a altura do prisma.',
    ['Qual é a área da base?', `${a}*${b}/2`],
    ['Qual é o volume?', `${a*b}*${c}/2`]));

add('cilindro', 'Revestimento de uma lata', ({a,b}) =>
  p(`Uma lata cilíndrica reta, sem tampa, tem raio ${a} e altura ${b}. Escreva a área da lateral e do fundo juntos como $k\\pi$.`,
    'Somar um disco e o retângulo obtido ao abrir a lateral',
    ['Somar dois discos e a lateral', 'Contar apenas a lateral da lata'],
    'A largura do retângulo é o comprimento da borda do fundo. A lata só conserva uma base.',
    ['Qual o coeficiente de $\\pi$ na área lateral?', `2*${a}*${b}`],
    ['Quanto vale $k$ na área inteira?', `${2*a*b}+${a}^2`]));

add('projecao', 'Vista de cima e altura', ({a,b,c}) =>
  p(`Um cabo vai de $(0,0,${c})$ a $(${3*a},${4*a},${c+b})$. Qual o comprimento da projeção no plano horizontal?`,
    'Conservar os dois deslocamentos horizontais e calcular a diagonal',
    ['Incluir o desnível no cálculo da diagonal', 'Somar os comprimentos horizontais como num trajeto em L'],
    'Ao projetar no plano horizontal, a altura dos dois extremos passa a zero. Sobram dois deslocamentos perpendiculares.',
    ['Qual o quadrado do comprimento projetado?', `${3*a}^2+${4*a}^2`],
    ['Quanto mede a projeção?', `sqrt(${25*a*a})`]));

group='Geometria analítica';

add('reta', 'Reta determinada por dois pontos', ({a,b,c,d}) => {
  const y=a*b+d;
  return p(`Ache a reta $y=mx+k$ pelos pontos $(${a},${y})$ e $(${a+c},${y+b*c})$.`,
    'Dividir a variação vertical pela horizontal e usar um ponto para achar k',
    ['Dividir a variação horizontal pela vertical para achar m', 'Usar a primeira ordenada como intercepto'],
    'A inclinação é a subida por unidade horizontal. O intercepto é a ordenada em x igual a zero.',
    ['Qual a subida entre o primeiro ponto e o segundo?', `${y+b*c}-${y}`],
    ['Quanto vale $m$?', `${b*c}/(${a+c}-${a})`],
    ['Quanto vale $k$?', `${y}-${b}*${a}`]);
});

add('circunferencia', 'Centro e raio por completamento de quadrados', ctx => {
  const {a,b,c}=ctx;
  const r=a+b+c;
  const rhs=r*r-a*a-b*b;
  return p(`Ache o raio de $x^2-${2*a}x+y^2+${2*b}y=${rhs}$.`,
    'Somar aos dois membros os quadrados das metades dos coeficientes lineares',
    ['Tirar a raiz do membro direito sem completar quadrados', 'Somar os quadrados dos coeficientes inteiros, sem tomar metades'],
    'A expressão ao quadrado produz o dobro do produto. Por isso o deslocamento em cada coordenada usa a metade do coeficiente linear.',
    ['Quanto deve ser somado, ao todo, em cada membro?', `${a}^2+${b}^2`],
    ['Qual o quadrado do raio?', `${rhs}+${a*a+b*b}`],
    ['Qual o raio?', `sqrt(${r*r})`]);
});

add('conica', 'Focos de elipses e hipérboles', ctx => {
  const [x,y,r]=legs(ctx);
  const ellipse=ctx.n%2===0;
  const a=ellipse?r:y;
  return p(`Determine a distância entre os focos de $\\frac{x^2}{${a*a}}${ellipse?'+':'-'}\\frac{y^2}{${x*x}}=1$.`,
    ellipse?'Subtrair os denominadores para achar o quadrado da distância do centro ao foco':'Somar os denominadores para achar o quadrado da distância do centro ao foco',
    [ellipse?'Somar os denominadores como na hipérbole':'Subtrair os denominadores como na elipse', 'Usar o maior denominador como distância entre focos'],
    ellipse?'Na elipse, o semieixo maior, o menor e a distância focal ao centro formam um triângulo retângulo com o semieixo maior como hipotenusa.':'Na hipérbole, o denominador do termo negativo é o quadrado da distância do centro ao foco menos o quadrado do semieixo real.',
    ['Qual o quadrado da distância do centro a um foco?', `${a*a}${ellipse?'-':'+'}${x*x}`],
    ['Qual a distância de um foco ao outro?', `2*sqrt(${ellipse?y*y:r*r})`]);
});

add('vetor', 'Vetor entre dois pontos', ({a,b,c,d}) =>
  p(`Encontre as componentes de $\\overrightarrow{AB}$ para $A=(${a},${b})$ e $B=(-${c},${b+d})$.`,
    'Subtrair a origem da extremidade coordenada a coordenada',
    ['Subtrair a extremidade da origem', 'Somar as coordenadas correspondentes dos dois pontos'],
    'Somando o vetor à posição inicial devemos chegar ao ponto final.',
    ['Qual o deslocamento horizontal, com sinal?', `-${c}-${a}`],
    ['Qual o deslocamento vertical, com sinal?', `${b+d}-${b}`]));

add('norma', 'Vetor unitário', ctx => {
  const [x,y,r]=legs(ctx);
  return p(`Obtenha o vetor de módulo 1 e mesmo sentido de $(-${x},${y})$.`,
    'Dividir ambas as componentes pelo comprimento',
    ['Trocar o sinal das duas componentes antes de dividir pelo módulo', 'Dividir pelo quadrado do comprimento'],
    'Um fator positivo conserva o sentido. Para reduzir o comprimento a 1, usamos o inverso do módulo.',
    ['Qual o módulo original?', `sqrt(${x}^2+${y}^2)`],
    ['Qual a primeira componente do vetor unitário?', `-${x}/${r}`],
    ['Qual a segunda?', `${y}/${r}`]);
});

group='Trigonometria';

add('trig', 'Razões do triângulo retângulo', ctx => {
  const [x,y,r]=legs(ctx);
  const which=ctx.pick(0,1,2);
  const ratios=['Cateto oposto sobre hipotenusa', 'Cateto adjacente sobre hipotenusa', 'Cateto oposto sobre cateto adjacente'];
  return p(`Em relação ao ângulo agudo $t$, os catetos oposto e adjacente medem ${x} e ${y}. Ache a hipotenusa e ${['o seno','o cosseno','a tangente'][which]} de $t$. Que razão usar?`,
    ratios[which], ratios.filter((_,index)=>index!==which),
    'Seno e cosseno comparam um cateto à hipotenusa. A tangente indica quanto se sobe por unidade de avanço.',
    ['Quanto mede a hipotenusa?', `sqrt(${x}^2+${y}^2)`],
    ['Quanto vale a razão pedida?', `${which===1?y:x}/${which===2?y:r}`]);
});

add('radiano', 'Arcos em graus e radianos', ({a,pick}) => {
  const angle=pick(30,45,60,90,120,135,150,210,225,240,270,300,315,330);
  return p(`Um arco de $${angle}^\\circ$ pertence a uma circunferência de raio ${a}. Escreva seu comprimento como $k\\pi$.`,
    'Converter em radianos e multiplicar pelo raio',
    ['Multiplicar o valor em graus diretamente pelo raio', 'Converter em radianos e multiplicar pelo diâmetro'],
    'Um radiano corresponde a um arco de comprimento igual ao raio. A meia-volta mede 180 graus e também $\\pi$ radianos.',
    ['Qual o coeficiente de $\\pi$ no ângulo em radianos?', `${angle}/180`],
    ['Qual o coeficiente $k$ no comprimento?', `${angle}*${a}/180`]);
});

add('periodo', 'Período e amplitude', ({a,b,c}) => {
  if (b===a) b++;
  return p(`Para $f(x)=${c}-${a}\\sin(${b}x)$, encontre a amplitude e o período fundamental.`,
    'Usar o módulo do fator externo na amplitude e dividir a volta pelo fator interno',
    ['Usar o fator interno como amplitude e o externo como frequência', 'Multiplicar a volta pelo fator interno para obter o período'],
    'O sinal negativo reflete a onda. O argumento precisa aumentar em exatamente uma volta para o gráfico se repetir pela primeira vez.',
    ['Qual é a amplitude?', a],
    ['Qual é o maior valor da função?', `${c}+${a}`],
    ['Escreva o período como $k\\pi$. Quanto vale $k$?', `2/${b}`]);
});

add('quadrante', 'Sinal e identidade fundamental', ctx => {
  const [x,y,r]=legs(ctx);
  const left=ctx.n%2===0;
  return p(`O seno de um ângulo no ${left?'segundo':'primeiro'} quadrante é $${x}/${r}$. Ache o cosseno.`,
    left?'Calcular o módulo pela identidade e escolher o sinal negativo':'Calcular o módulo pela identidade e escolher o sinal positivo',
    [left?'Tomar a raiz positiva como cosseno':'Trocar o sinal da raiz positiva', 'Subtrair o seno de 1 para achar o cosseno'],
    'A soma dos quadrados das coordenadas vale 1. A coordenada horizontal é negativa à esquerda do eixo vertical e positiva à direita.',
    ['Quanto vale o quadrado do cosseno?', `1-(${x}/${r})^2`],
    ['Qual o cosseno com sinal?', `${left?-y:y}/${r}`]);
});

add('arco-duplo', 'Cosseno de arco duplo', ctx => {
  const [x,,r]=legs(ctx);
  const sine=ctx.n%2===0;
  return p(`Se $\\${sine?'sin':'cos'} t=${x}/${r}$, calcule $\\cos(2t)$.`,
    sine?'Subtrair de 1 o dobro do quadrado do seno':'Subtrair 1 do dobro do quadrado do cosseno',
    [sine?'Subtrair 1 do dobro do quadrado do seno':'Subtrair de 1 o dobro do quadrado do cosseno','Dobrar diretamente o valor informado'],
    'O cosseno do dobro é o quadrado do cosseno menos o quadrado do seno. A identidade fundamental elimina a razão desconhecida.',
    ['Qual o quadrado da razão fornecida?', `(${x}/${r})^2`],
    ['Quanto vale o cosseno do dobro?', sine?`1-2*(${x}/${r})^2`:`2*(${x}/${r})^2-1`]);
});

group='Geometria plana';
add('ang-inscrito', 'Ângulo inscrito e arco maior', ({a,b}) => {
  const arc=3*a+4*b;
  return p(`O arco menor AB mede $${arc}^\\circ$. Com P no interior desse arco menor, ache o ângulo inscrito APB.`,
    'Tomar metade do arco maior',
    ['Tomar metade do arco menor', 'Usar o arco maior inteiro'],
    'O ângulo inscrito vê o arco que não contém seu vértice. A medida do ângulo central para esse arco é o dobro da medida inscrita.',
    ['Quantos graus mede o arco sem P?', `360-${arc}`],
    ['Quantos graus mede o ângulo?', `(360-${arc})/2`]);
});

export const geometryTopics: Record<string,string> = {
  'geometry-basics': 'segmentos',
  'angles-polygons': 'poligonos',
  'geometry-similarity': 'pitagoras',
  'spatial-geometry': 'prisma',
  'trigonometry': 'trig',
  'analytic-geometry': 'reta',
  'geo-01-nocoes-fundamentais-de-geometria': 'segmentos',
  'geo-05-quadrilateros-e-poligonos-notaveis': 'trapezio',
  'geo-06-circunferencia-e-circulo': 'cordas',
  'geo-07-transformacoes-geometricas-e-construcoes': 'reflexao',
  'geo-09-geometria-espacial-de-posicao': 'projecao',
  'tri-02-ciclo-trigonometrico-e-funcoes-trigonometricas': 'radiano',
  'tri-03-identidades-transformacoes-e-equacoes-trigonometricas': 'arco-duplo',
  'age-03-circunferencia': 'circunferencia',
  'age-04-conicas': 'conica',
  'age-05-vetores': 'vetor',
};
