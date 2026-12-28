---
id: geo-06-circunferencia-e-circulo-geo-06-04
topicId: geo-06-circunferencia-e-circulo
title: Ângulos na circunferência
difficulty: Médio
estimatedMinutes: 18
order: 4
summary: Calcular ângulos formados por cordas ou secantes.
status: ready
goals:
  - Calcular ângulos formados por cordas ou secantes
prerequisites:
tags:
  - geo-06-04
canonicalIds:
  - GEO.06.04
---
## Ângulos na circunferência

Duas cordas $AC$ e $BD$ se cruzam em $P$. O ângulo $APB$ é externo ao triângulo $BPC$. Logo é a soma de $PBC$ e $BCP$, ângulos inscritos que veem os arcos $DC$ e $BA$. Assim o ângulo procurado vale a metade da soma dessas medidas.

Se $P$ está fora e as secantes passam por $A,C$ e $B,D$, nessa ordem a partir de $P$, considere o triângulo $PAD$. O ângulo externo $CAD$ é a soma do ângulo em $P$ com $PDA$. Isolando o ângulo em $P$, fica metade da diferença entre o arco distante $CD$ e o próximo $AB$.

### Um encontro dentro do disco

As cordas interceptam arcos opostos de $64^\circ$ e $90^\circ$. A soma dá $154^\circ$. Divida por dois para obter $77^\circ$. O ângulo vizinho mede $180^\circ-77^\circ=103^\circ$.

As medidas dos arcos são angulares. Comprimentos em centímetros não podem entrar diretamente nessa conta.

### Por que muda a operação quando o encontro é exterior?

Volte ao segundo desenho. Use uma secante que passa, nessa ordem, por $P,A,C$ e outra por $P,B,D$. Ligue $A$ a $D$. O ângulo $CAD$ está do lado de fora do triângulo $PAD$, pois $AC$ prolonga $PA$. Um ângulo externo é a soma dos dois internos que não lhe são vizinhos. Neste caso,

$\angle CAD=\angle APD+\angle PDA$.

Queremos a primeira parcela da direita. Para isolá-la, precisamos **subtrair** $\angle PDA$. Se o arco distante $CD$ mede $144^\circ$ e o próximo $AB$ mede $38^\circ$, os dois ângulos inscritos medem $72^\circ$ e $19^\circ$. Logo a abertura entre as secantes mede $72^\circ-19^\circ=53^\circ$.

No caso interior, o ângulo pedido era o próprio ângulo externo ao pequeno triângulo. No exterior, procurávamos uma das parcelas que compõem o ângulo externo. Essa mudança explica as duas contas sem decorar a posição dos sinais.

### O ângulo entre tangente e corda

No ponto $A$ de uma circunferência de centro $O$, trace a tangente e a corda $AB$. Suponha que o arco menor $AB$ meça $100^\circ$. No triângulo isósceles $AOB$, os ângulos da base medem $(180^\circ-100^\circ)/2=40^\circ$. Como o raio $OA$ é perpendicular à tangente, a abertura aguda entre a tangente e a corda mede $90^\circ-40^\circ=50^\circ$.

Apareceu a metade do arco. Se a medida do arco menor for $\alpha$, a mesma conta dá $90^\circ-(180^\circ-\alpha)/2=\alpha/2$. O ângulo suplementar mede $(360^\circ-\alpha)/2$, metade do arco maior. No caso em que a corda é um diâmetro, ambos os ângulos são retos diretamente pela perpendicularidade do raio à tangente.

:::tente
Duas secantes partem do mesmo ponto exterior e formam um ângulo de $25^\circ$. O arco próximo mede $46^\circ$. Quanto mede o distante?
:::resposta
A diferença entre os arcos vale duas vezes o ângulo, portanto $50^\circ$. O arco distante mede $46^\circ+50^\circ=96^\circ$. Conferindo, a metade de $96-46$ é 25.
:::
