---
id: affine-problems
topicId: function-affine
title: Modelagem com Função Afim
difficulty: Difícil
estimatedMinutes: 19
order: 3
summary: Escolha de uma taxa constante e verificação do intervalo em que ela vale.
status: ready
goals:
  - Modelar situações reais
  - Identificar taxa constante
  - Resolver problemas
prerequisites:
tags:
canonicalIds:
  - FUN.02.07
---
Um serviço cobra $12$ unidades por mês mais $3$ por hora usada. Se o custo cresce sempre $3h$ para um acréscimo de $h$ horas, então $C(x+h)-C(x)=3h$. Tomando $x=0$, obtemos $C(h)=12+3h$. A hipótese de taxa constante justifica a forma afim.

## Comparando dois planos

Um segundo plano cobra $6$ por hora, sem mensalidade. A diferença dos preços é $12+3x-6x=12-3x$. Os custos coincidem quando $x=4$. Abaixo de quatro horas o primeiro custa mais. Acima, custa menos.

Dois dados determinam uma única reta que passa por eles, mas não provam que o preço se comporte assim entre as medições. Se a cobrança for por hora iniciada, $1{,}1$ hora custa tanto quanto duas horas. O modelo contínuo deixa de valer.

## Descobrir a parte fixa da conta

Uma oficina cobrou $95$ reais por duas horas de serviço e $155$ reais por cinco horas. Suponha que cobre uma visita e, depois, um valor por hora, com frações de hora proporcionais. O que se pode descobrir comparando as duas contas?

A visita está incluída em ambas. Ao subtrair os totais, o valor da visita desaparece. Sobram $155-95=60$ reais referentes às três horas a mais. Cada hora custa, portanto, $20$ reais. Das duas primeiras horas conhecemos agora o custo, $40$ reais. A visita custou $95-40=55$ reais.

Para $t$ horas de trabalho, $C(t)=55+20t$. Usar $95/2$ como preço da hora distribuiria o custo da visita pelas duas horas do primeiro serviço. A taxa de $20$ reais responde a outra pergunta, quanto custa prolongar o serviço em uma hora.

Um orçamento de $130$ reais impõe $55+20t\le130$. Restam $75$ reais para o trabalho, suficientes para $75/20=3{,}75$ horas. Como $0{,}75\cdot60=45$, podemos contratar até três horas e quarenta e cinco minutos.

:::tente
Se a oficina cobrar cada hora iniciada por inteiro, quanto pagaremos por três horas e dez minutos? O orçamento ainda basta?
:::resposta
Teremos de pagar quatro horas, logo $55+4\cdot20=135$ reais. O orçamento deixa de bastar. Nesse regime, três horas completas são o maior tempo que os $130$ reais cobrem.
:::
