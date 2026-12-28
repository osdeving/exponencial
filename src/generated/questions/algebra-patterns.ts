/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.questions.md.

import type { Question } from '../../types';

export const QUESTIONS: Question[] = [
  {
    "id": "algebra-patterns-question-1",
    "lessonId": "algebra-patterns",
    "text": "O primeiro termo vale $11$. Avançar uma posição acrescenta $6$. Dê a lei do termo de índice $n$, começando em $1$.",
    "type": "self-check",
    "explanation": "A regra especifica o aumento para todas as posições, e até a posição $n$ fazemos $n-1$ avanços.",
    "hint": "Conte os saltos até o terceiro termo.",
    "number": 1,
    "solution": {
      "mode": "step-by-step",
      "steps": [
        {
          "type": "markdown",
          "title": "Primeiro passo",
          "content": "Do primeiro ao segundo há um salto. Do primeiro ao terceiro, dois. Assim somamos $6$ exatamente $n-1$ vezes."
        },
        {
          "type": "markdown",
          "title": "Conferência",
          "content": "Na posição um, $6\\cdot1+5=11$. A diferença entre a expressão em $n+1$ e em $n$ é sempre $6$."
        }
      ]
    },
    "answer": "$11+6(n-1)=6n+5$."
  },
  {
    "id": "algebra-patterns-question-2",
    "lessonId": "algebra-patterns",
    "text": "Uma fila tem $n$ quadrados de palitos, lado a lado. Vizinhos compartilham uma aresta. Quantos palitos são usados?",
    "type": "self-check",
    "explanation": "O primeiro quadrado requer quatro palitos. Cada próximo aproveita um lado e acrescenta três.",
    "hint": "Conte separadamente os palitos horizontais e os verticais.",
    "number": 2,
    "solution": {
      "mode": "step-by-step",
      "steps": [
        {
          "type": "markdown",
          "title": "Primeiro passo",
          "content": "Cada quadrado tem um lado superior e um inferior. São $2n$ palitos horizontais."
        },
        {
          "type": "markdown",
          "title": "Conferência",
          "content": "Há $n+1$ divisões verticais contando as duas extremidades. No total $2n+(n+1)=3n+1$."
        }
      ]
    },
    "answer": "$3n+1$, para $n\\ge1$."
  },
  {
    "id": "algebra-patterns-question-3",
    "lessonId": "algebra-patterns",
    "text": "Os dois primeiros termos são $2$ e $4$. Pode-se concluir que o próximo é $6$?",
    "type": "self-check",
    "explanation": "A regra de somar dois e a de dobrar o anterior produzem os mesmos primeiros termos.",
    "hint": "Compare duas regras a partir do primeiro termo.",
    "number": 3,
    "solution": {
      "mode": "step-by-step",
      "steps": [
        {
          "type": "markdown",
          "title": "Primeiro passo",
          "content": "Somar dois a cada passo produz $2,4,6$."
        },
        {
          "type": "markdown",
          "title": "Conferência",
          "content": "Dobrar a cada passo produz $2,4,8$. Ambas respeitam os dados e divergem depois."
        }
      ]
    },
    "answer": "Não. Também pode ser $8$."
  }
];
