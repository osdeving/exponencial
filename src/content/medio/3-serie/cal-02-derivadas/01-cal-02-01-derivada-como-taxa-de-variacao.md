---
id: cal-02-derivadas-cal-02-01
topicId: cal-02-derivadas
title: Derivada como taxa de variação
difficulty: Médio
estimatedMinutes: 12
order: 1
summary: Obter uma derivada pelo limite das taxas médias.
status: ready
goals:
  - Obter uma derivada pelo limite das taxas médias
prerequisites:
tags:
  - cal-02-01
canonicalIds:
  - CAL.02.01
---
## Quanto cresce a área quando o lado aumenta?

Aumentar em 1 cm o lado de um quadrado de 5 cm acrescenta $36-25=11$ cm² à área. Com um acréscimo de apenas $0{,}1$ cm, ganhamos $5{,}1^2-25=1{,}01$ cm². Por centímetro de aumento, a segunda taxa é $1{,}01/0{,}1=10{,}1$.

Desenhe o quadrado maior sobre o menor, com um vértice em comum. Para o lado inicial $a$ e um acréscimo $h>0$, sobram duas tiras de área $ah$ e um quadradinho de área $h^2$. A taxa média é $(2ah+h^2)/h=2a+h$. A identidade algébrica da diferença de áreas vale também para pequenas reduções do lado. Quando $h$ tende a zero, a contribuição do quadradinho à taxa desaparece. Fica $2a$, ou 10 no caso inicial.

A derivada $f'(a)$ é o limite finito de $[f(a+h)-f(a)]/h$ quando $h$ tende a zero. Ela mede a variação local da saída por unidade de entrada. Para uma função constante, toda diferença é nula. Para $f(x)=mx+b$, a diferença é $mh$ e a derivada é $m$.

## Exemplo resolvido

Se $f(x)=3x^2+2x-1$, a diferença $f(a+h)-f(a)$ vale $6ah+3h^2+2h$ depois de cancelar os termos constantes em $h$. Dividir por $h\ne0$ produz $6a+3h+2$. Portanto $f'(a)=6a+2$.

Uma taxa local pode ser negativa mesmo que a quantidade medida seja positiva. Em $a=-2$, temos $f(a)=7$ e $f'(a)=-10$.

## De onde vêm as regras de derivação

Na soma de duas funções, a variação total é a soma das variações. Ao dividir tudo por $h$, ainda temos uma soma. Se as duas taxas tendem a limites finitos, a soma tende à soma dos limites, pois seu erro é no máximo a soma dos erros individuais. Um fator constante também pode sair do quociente. Assim se justifica derivar o polinômio termo a termo.

Para potências inteiras positivas, ponha $u=a+h$ e $v=a$. Por exemplo,

$$
\frac{u^3-v^3}{u-v}=u^2+uv+v^2,\qquad u\ne v.
$$

Ao multiplicar de volta por $u-v$, os termos intermediários se cancelam. Quando $h$ tende a zero, as três parcelas tendem a $a^2$, dando $3a^2$. Para $n\ge2$, o mesmo cancelamento dá

$$
\frac{u^n-v^n}{u-v}=\sum_{k=0}^{n-1}u^{n-1-k}v^k.
$$

Cada uma das $n$ parcelas tende a $a^{n-1}$. Portanto a derivada de $x^n$ em $a$ vale $na^{n-1}$.

:::tente
Para $V(x)=x^3$, qual é a taxa de crescimento do volume de um cubo com aresta de 2 cm?
:::resposta
$V'(2)=3\cdot2^2=12$ cm³ por centímetro. Ao aumentar um pouco a aresta, crescem três lâminas junto às faces, cada qual com base de 4 cm². As contribuições junto às arestas e ao vértice têm fatores $h^2$ ou $h^3$ e desaparecem da taxa no limite.
:::
