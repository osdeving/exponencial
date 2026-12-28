/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.questions.md.

import type { Question } from '../../types';

export const QUESTIONS: Question[] = [
  {
    "id": "fundamentos-aritmetica-06-question-1",
    "lessonId": "fundamentos-aritmetica-06",
    "text": "Para testar a igualdade de $(a,b)$ e $(c,d)$, o programa compara os produtos cruzados.\n\nUm programador quer permitir denominador zero, mantendo o teste $ad=bc$. Compare $(1,2)$ com $(0,0)$, depois $(0,0)$ com $(2,3)$ e finalmente $(1,2)$ com $(2,3)$. Que defeito teria essa implementação de igualdade?",
    "type": "self-check",
    "explanation": "A relação perderia a transitividade.",
    "hint": "Uma igualdade confiável precisa permitir que você substitua um registro por outro duas vezes seguidas.",
    "number": 1,
    "section": "A divisão em ℤ",
    "source": "Matemática do zero à criptografia · Caderno 06",
    "solution": {
      "mode": "static",
      "steps": [
        {
          "type": "markdown",
          "content": "Nos dois testes com $(0,0)$, os dois produtos são zero. O código diria que os pares representam o mesmo valor. No último, $1\\cdot3=3$ e $2\\cdot2=4$. A igualdade falha. Perdemos a transitividade, a regra que permite concluir $A=C$ de $A=B$ e $B=C$.\n\nO problema também aparece em $0x=a$. Para $a\\ne0$, nenhuma solução existe. Para $a=0$, qualquer valor serve. Em nenhum dos casos há um quociente único.\n\n**Confira sua justificativa**\n\n- Comparei os três pares pelos produtos inteiros.\n- Expliquei qual propriedade da igualdade falha.\n- Distingui falta de solução de falta de unicidade."
        }
      ]
    },
    "answer": "A relação perderia a transitividade."
  },
  {
    "id": "fundamentos-aritmetica-06-question-2",
    "lessonId": "fundamentos-aritmetica-06",
    "text": "Dois pares de inteiros $(a,b)$ e $(c,d)$ com denominadores não nulos representam o mesmo racional se $ad=bc$.\n\nConsidere $b\\ne0$. Prove, usando só a definição entre pares, que multiplicar os dois campos por qualquer inteiro $k\\ne0$ preserva o valor. Isso também funciona com $k<0$? Explique em que passo entra a hipótese $k\\ne0$.",
    "type": "self-check",
    "explanation": "Todo fator inteiro não nulo conserva a equivalência, mesmo negativo.",
    "hint": "Compare (a,b) com (ka,kb). Antes do teste, confira se os dois registros são admissíveis.",
    "number": 2,
    "section": "A construção dos números racionais",
    "source": "Matemática do zero à criptografia · Caderno 06",
    "solution": {
      "mode": "static",
      "steps": [
        {
          "type": "markdown",
          "content": "Como $k$ e $b$ são inteiros não nulos, $kb\\ne0$. O par novo é válido. Pela associatividade e comutatividade em $\\mathbb Z$, $a(kb)=b(ka)$. A equivalência está provada, inclusive para $k$ negativo. Com $k=0$ a igualdade de produtos ainda seria verdadeira, mas o segundo par nem sequer pertenceria ao conjunto permitido.\n\n**Confira sua justificativa**\n\n- Justifiquei a validade do novo denominador.\n- Usei apenas a igualdade de produtos em inteiros.\n- Expliquei o caso negativo e a exclusão de zero."
        }
      ]
    },
    "answer": "Todo fator inteiro não nulo conserva a equivalência, mesmo negativo."
  },
  {
    "id": "fundamentos-aritmetica-06-question-3",
    "lessonId": "fundamentos-aritmetica-06",
    "text": "As frações de entrada são $a/b$ e $c/d$, com denominadores não nulos.\n\nUm programa ordena frações usando sempre $ad<bc$, sem verificar o sinal dos denominadores. Dê uma entrada em que ele inverte a ordem e proponha uma correção. Explique se a comparação de igualdade sofre do mesmo defeito.",
    "type": "self-check",
    "explanation": "Um exemplo é $(1,-2)$ frente a $(1,3)$. Normalize os denominadores para que sejam positivos. A igualdade por produtos cruzados é preservada.",
    "hint": "Use (1,-2) e (1,3). Observe o sinal da escala comum.",
    "number": 3,
    "section": "Representação irredutível e relação de ordem",
    "source": "Matemática do zero à criptografia · Caderno 06",
    "solution": {
      "mode": "static",
      "steps": [
        {
          "type": "markdown",
          "content": "A primeira fração é negativa e a segunda é positiva. Mas $1\\cdot3<(-2)\\cdot1$ é falso. O algoritmo tratou a escala comum negativa como positiva. Substitua $(1,-2)$ por $(-1,2)$. Agora $-3<2$ é verdadeiro. Em geral, normalize os sinais antes de ordenar. A igualdade $ad=bc$ continua válida sem a normalização porque multiplicar ambos os lados por um número negativo preserva a igualdade e inverte a desigualdade estrita.\n\n**Confira sua justificativa**\n\n- Exibi uma entrada que dá resultado errado.\n- Justifiquei a correção para qualquer par válido.\n- Distingui comparação de ordem e de igualdade."
        }
      ]
    },
    "answer": "Um exemplo é $(1,-2)$ frente a $(1,3)$. Normalize os denominadores para que sejam positivos. A igualdade por produtos cruzados é preservada."
  }
];
