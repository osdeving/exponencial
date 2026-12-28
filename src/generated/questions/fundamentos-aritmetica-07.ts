/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.questions.md.

import type { Question } from '../../types';

export const QUESTIONS: Question[] = [
  {
    "id": "fundamentos-aritmetica-07-question-1",
    "lessonId": "fundamentos-aritmetica-07",
    "text": "Alguém escreveu $\\frac34-\\frac25=\\frac{12}{20}-\\frac6{20}$. Identifique a primeira igualdade inválida em cada conversão. Explique o erro sem se limitar a informar o total correto.",
    "type": "self-check",
    "explanation": "São 15 vigésimos menos 8 vigésimos, o que dá 7 vigésimos.",
    "hint": "Descreva quantos vigésimos formam um quarto. Depois faça o mesmo para um quinto. Confira cada conversão por produtos cruzados.",
    "number": 1,
    "section": "Adição e subtração em ℚ",
    "source": "Matemática do zero à criptografia · Caderno 07",
    "solution": {
      "mode": "static",
      "steps": [
        {
          "type": "markdown",
          "content": "Cada quarto contém cinco vigésimos, porque $4\\cdot5=20$. Logo três quartos são quinze vigésimos. Cada quinto contém quatro vigésimos e dois quintos são oito. Também podemos rejeitar as conversões propostas pois $3\\cdot20\\ne4\\cdot12$ e $2\\cdot20\\ne5\\cdot6$.\n\nO oposto de $c/d$ é $(-c)/d$, pois os numeradores se anulam na soma. Assim a subtração resulta em $(15-8)/20=7/20$. O método de usar vigésimos estava correto. A falha foi na contagem de cada parcela.\n\n**Confira sua justificativa**\n\n- Separei a escolha do denominador do cálculo dos numeradores.\n- Mostrei por que as duas escritas mudavam o valor.\n- Obtive a diferença mantendo a mesma unidade."
        }
      ]
    },
    "answer": "São 15 vigésimos menos 8 vigésimos, o que dá 7 vigésimos."
  },
  {
    "id": "fundamentos-aritmetica-07-question-2",
    "lessonId": "fundamentos-aritmetica-07",
    "text": "Multiplicamos os pares de inteiros $(a,b)$ e $(c,d)$ campo a campo, com $b,d$ não nulos. O par $(1,1)$ representa a unidade.\n\nPara $a\\ne0$, qual registro multiplicado por $(a,b)$ entrega o valor 1? Verifique pela definição entre pares e prove que não há dois valores diferentes com essa propriedade. Por que a construção falha para o zero?",
    "type": "self-check",
    "explanation": "O inverso é representado por $(b,a)$ e só existe se $a\\ne 0$.",
    "hint": "Para a unicidade, suponha que xu=1 e xv=1. Comece com u=u · 1 e faça uma substituição.",
    "number": 2,
    "section": "A multiplicação em ℚ",
    "source": "Matemática do zero à criptografia · Caderno 07",
    "solution": {
      "mode": "static",
      "steps": [
        {
          "type": "markdown",
          "content": "O registro $(b,a)$ é permitido porque $a\\ne0$. O produto é $(ab,ba)$, equivalente a $(1,1)$ pois $ab=ba$. Para $x=a/b$, se $u,v$ são inversos, então\n\n$$\nu=u(xv)=(ux)v=1v=v.\n$$\n\nO inverso é único como número, embora possua muitas escritas. Se $a=0$, a tentativa criaria denominador zero. Tampouco existe uma alternativa, pois qualquer produto com o zero tem numerador nulo e não representa 1.\n\n**Confira sua justificativa**\n\n- Verifiquei o produto usando a equivalência entre pares.\n- Demonstrei unicidade com associatividade e identidade.\n- Excluí qualquer inverso para o zero."
        }
      ]
    },
    "answer": "O inverso é representado por $(b,a)$ e só existe se $a\\ne 0$."
  },
  {
    "id": "fundamentos-aritmetica-07-question-3",
    "lessonId": "fundamentos-aritmetica-07",
    "text": "Mostre que para $A=a/b$ e $B=c/d$ o quociente existe e é único sempre que $b,c,d\\ne0$. Explique em prosa por que se inverte justamente a segunda fração. Examine também $A=0$ e o que ocorreria se $B=0$.",
    "type": "self-check",
    "explanation": "A solução única é $x=ad/(bc)$ para $b,c,d$ não nulos. Se o divisor é zero, o quociente não está definido.",
    "hint": "Use o inverso de B. Primeiro descubra qual deveria ser o valor de qualquer solução. Depois multiplique o candidato por B para provar que resolve a equação.",
    "number": 3,
    "section": "O inverso multiplicativo e a divisão",
    "source": "Matemática do zero à criptografia · Caderno 07",
    "solution": {
      "mode": "static",
      "steps": [
        {
          "type": "markdown",
          "content": "O divisor $B$ é o fator que acompanha a incógnita. Para deixá-la sozinha, multiplicamos por $B^{-1}=d/c$. Para qualquer solução,\n\n$$\nB^{-1}(Bx)=B^{-1}A,\\qquad (B^{-1}B)x=B^{-1}A.\n$$\n\nLogo toda solução tem de valer $x=B^{-1}A=ad/(bc)$. O denominador é válido, pois $bc\\ne0$. E o candidato funciona, pois $B(B^{-1}A)=(BB^{-1})A=A$. Isso prova existência e unicidade sem pressupor a regra de divisão.\n\nO dividendo pode ser zero. Se o divisor for não nulo, a única resposta será zero. Com divisor zero, $0x=A$ não admite solução quando $A\\ne0$ e admite todas quando $A=0$.\n\n**Confira sua justificativa**\n\n- Identifiquei o fator que precisa virar 1 e justifiquei por que ele tem inverso.\n- Provei que toda solução é o candidato e que o candidato funciona.\n- Distingui os casos de dividendo e divisor nulos."
        }
      ]
    },
    "answer": "A solução única é $x=ad/(bc)$ para $b,c,d$ não nulos. Se o divisor é zero, o quociente não está definido."
  }
];
