/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.questions.md.

import type { Question } from '../../types';

export const QUESTIONS: Question[] = [
  {
    "id": "fundamentos-aritmetica-05-question-1",
    "lessonId": "fundamentos-aritmetica-05",
    "text": "Um móvel pode deslocar-se 84 ou 54 unidades sobre uma reta, num sentido ou no outro. Partindo da origem, poderá atingir o ponto de abscissa 42? E o de abscissa 9? Justifique ambas as respostas.",
    "type": "self-check",
    "explanation": "É possível chegar a 42. A posição 9 é impossível porque cada deslocamento preserva os múltiplos de 6.",
    "hint": "Exprima 42 como combinação inteira de 84 e 54. Examine quais são os divisores comuns a todas as combinações dessa espécie.",
    "number": 1,
    "section": "O máximo divisor comum",
    "source": "Exponencial · Fundamentos de aritmética 05",
    "solution": {
      "mode": "static",
      "steps": [
        {
          "type": "markdown",
          "content": "Dois avanços de 84 unidades seguidos de três recuos de 54 dão um avanço de 6 unidades. Repetindo sete vezes esses deslocamentos, atingimos o ponto de abscissa 42.\n\nQualquer que seja a sucessão de deslocamentos, a abscissa final será da forma $84s+54t$, com $s,t$ inteiros. Ora, 6 divide 84 e 54, mas não divide 9. Logo é impossível atingir o segundo ponto.\n\n**Confira sua justificativa**\n\n- Exibi uma sucessão de deslocamentos que leva a 42.\n- Justifiquei a impossibilidade de chegar a 9 para toda sucessão de deslocamentos."
        }
      ]
    },
    "answer": "É possível chegar a 42. A posição 9 é impossível porque cada deslocamento preserva os múltiplos de 6."
  },
  {
    "id": "fundamentos-aritmetica-05-question-2",
    "lessonId": "fundamentos-aritmetica-05",
    "text": "Dividindo 84 e 54 pelo seu MDC, obtivemos o par $(14,9)$. Haverá outro par $(x,y)$ de naturais positivos primos entre si tal que $14y=9x$? Resolva a questão sem recorrer ao cálculo com frações.",
    "type": "self-check",
    "explanation": "O único par positivo coprimo possível é $(14,9)$.",
    "hint": "Observe que 9 ∣ 14y. Aplique a proposição 2 e substitua na igualdade dada o valor assim obtido para y.",
    "number": 2,
    "section": "Números primos entre si",
    "source": "Exponencial · Fundamentos de aritmética 05",
    "solution": {
      "mode": "static",
      "steps": [
        {
          "type": "markdown",
          "content": "Como 9 e 14 são primos entre si, $9\\mid y$. Seja, pois, $y=9k$, com $k$ natural positivo. Da igualdade $14\\cdot9k=9x$, segue-se que $x=14k$.\n\nOra, $k$ divide $x$ e $y$, que são primos entre si. Logo $k=1$, de onde $x=14$ e $y=9$. Em geral, se $uy=vx$, sendo $u,v$ positivos e coprimos, o mesmo argumento dá $y=vk$ e $x=uk$. Se $x,y$ também são positivos e coprimos, então $k=1$.\n\n**Confira sua justificativa**\n\n- Verifiquei a hipótese do lema dos coprimos.\n- Exprimi os dois números por meio de um mesmo fator inteiro.\n- Justifiquei por que esse fator só pode ser 1."
        }
      ]
    },
    "answer": "O único par positivo coprimo possível é $(14,9)$."
  },
  {
    "id": "fundamentos-aritmetica-05-question-3",
    "lessonId": "fundamentos-aritmetica-05",
    "text": "Dois arquivos usam registros de 84 e 54 bytes, respectivamente. A leitura começa no início e deve consumir a mesma quantidade de bytes em ambos, sem ler um registro pela metade.\n\nNo exemplo dos dois arquivos, determine todas as quantidades positivas de bytes que se podem ler nas condições enunciadas. Seria possível dividir 1 000 bytes em duas partes não vazias, cada qual comportando um número inteiro de registros de qualquer dos dois tamanhos?",
    "type": "self-check",
    "explanation": "As fronteiras são os múltiplos positivos de 756 bytes. O corte pedido é impossível.",
    "hint": "Se os comprimentos das duas partes forem múltiplos de um mesmo número, que se pode afirmar da soma?",
    "number": 3,
    "section": "O mínimo múltiplo comum",
    "source": "Exponencial · Fundamentos de aritmética 05",
    "solution": {
      "mode": "static",
      "steps": [
        {
          "type": "markdown",
          "content": "O mínimo múltiplo comum é $6\\cdot14\\cdot9=756$. A 756 bytes correspondem nove registros de 84 bytes ou catorze de 54. As quantidades procuradas são, pois, os números $756k$, com $k$ natural positivo.\n\nSe fosse possível a divisão proposta, 1 000 seria a soma de dois múltiplos de 756 e, portanto, múltiplo de 756. Mas $1\\,000=756\\cdot1+244$. Logo a divisão é impossível.\n\n**Confira sua justificativa**\n\n- Determinei o primeiro múltiplo comum positivo e caracterizei os demais.\n- Justifiquei a impossibilidade da divisão em duas partes."
        }
      ]
    },
    "answer": "As fronteiras são os múltiplos positivos de 756 bytes. O corte pedido é impossível."
  },
  {
    "id": "fundamentos-aritmetica-05-question-951",
    "lessonId": "fundamentos-aritmetica-05",
    "text": "Encontre todos os pares de inteiros $(x,y)$ que satisfazem $12x+18y=30$.",
    "type": "self-check",
    "explanation": "Dividir por 6 dá $2x+3y=5$. Subtraia a solução $(1,1)$. De $2(x-1)=-3(y-1)$ vem $3\\mid x-1$ e a substituição dá a segunda coordenada.",
    "number": 951,
    "source": "Exponencial · Fundamentos de aritmética 05",
    "answer": "$(1+3t,1-2t)$, com $t\\in\\mathbb Z$."
  },
  {
    "id": "fundamentos-aritmetica-05-question-952",
    "lessonId": "fundamentos-aritmetica-05",
    "text": "Quantos divisores positivos de 180 são quadrados perfeitos?",
    "type": "self-check",
    "explanation": "Em $180=2^2\\cdot3^2\\cdot5$, um quadrado precisa de expoentes pares. Restam dois expoentes possíveis para cada um dos primos 2 e 3, e apenas zero para 5. Os quadrados são 1, 4, 9 e 36.",
    "number": 952,
    "source": "Exponencial · Fundamentos de aritmética 05",
    "answer": "Quatro."
  }
];
