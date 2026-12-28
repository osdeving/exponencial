/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.questions.md.

import type { Question } from '../../types';

export const QUESTIONS: Question[] = [
  {
    "id": "functions-graphs-question-1",
    "lessonId": "functions-graphs",
    "text": "Se o gráfico de uma reta sobe da esquerda para a direita, a função é:",
    "type": "multiple-choice",
    "explanation": "Quando a reta sobe da esquerda para a direita, a função é crescente.",
    "hint": "Observe o comportamento da reta ao avançar no eixo x.",
    "number": 1,
    "options": [
      "Constante",
      "Decrescente",
      "Crescente",
      "Indefinida"
    ],
    "correctAnswer": 2
  },
  {
    "id": "functions-graphs-question-2",
    "lessonId": "functions-graphs",
    "text": "Onde o gráfico de $y=9-3x$ encontra o eixo horizontal?",
    "type": "self-check",
    "explanation": "Faça $9-3x=0$. A entrada $3$ torna nula a saída.",
    "hint": "No eixo horizontal, qual coordenada vale zero?",
    "number": 2,
    "answer": "Em $(3,0)$."
  },
  {
    "id": "functions-graphs-question-3",
    "lessonId": "functions-graphs",
    "text": "Se $g(x)=1$ para $x<0$ e $g(x)=x+3$ para $x\\ge0$, quanto vale $g(0)$?",
    "type": "self-check",
    "explanation": "Zero pertence apenas à segunda faixa. A primeira desigualdade é estrita.",
    "hint": "Localize a condição que aceita igualdade.",
    "number": 3,
    "answer": "$3$."
  },
  {
    "id": "functions-graphs-question-4",
    "lessonId": "functions-graphs",
    "text": "Uma função pode ser par e ímpar ao mesmo tempo?",
    "type": "self-check",
    "explanation": "As duas condições exigem $g(x)=g(-x)=-g(x)$, daí $2g(x)=0$ para todo $x$.",
    "hint": "Compare as duas fórmulas para a entrada oposta.",
    "number": 4,
    "answer": "Sim, a função identicamente nula num domínio simétrico."
  },
  {
    "id": "functions-graphs-question-5",
    "lessonId": "functions-graphs",
    "text": "Se $g(5)=7$, qual ponto de $y=2g(x-3)$ corresponde ao ponto $(5,7)$?",
    "type": "self-check",
    "explanation": "Resolva $x-3=5$ e dobre a saída. O primeiro passo altera a posição horizontal e o segundo a vertical.",
    "hint": "Faça o argumento de $g$ valer cinco.",
    "number": 5,
    "answer": "$(8,14)$."
  },
  {
    "id": "functions-graphs-question-6",
    "lessonId": "functions-graphs",
    "text": "Uma função de domínio real tem período $4$ e $f(2)=9$. Quanto vale $f(14)$?",
    "type": "self-check",
    "explanation": "A diferença entre as entradas é $12$, ou seja, três períodos completos.",
    "hint": "Escreva $14$ como $2$ mais um múltiplo de quatro.",
    "number": 6,
    "answer": "$9$."
  }
];
