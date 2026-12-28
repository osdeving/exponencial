/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.questions.md.

import type { Question } from '../../types';

export const QUESTIONS: Question[] = [
  {
    "id": "progressions-patterns-question-1",
    "lessonId": "progressions-patterns",
    "text": "Para $a_n=n(n+1)$, qual o quinto termo?",
    "type": "self-check",
    "explanation": "Substitua o índice por $5$, obtendo $5\\cdot6$.",
    "number": 1,
    "answer": "$30$."
  },
  {
    "id": "progressions-patterns-question-2",
    "lessonId": "progressions-patterns",
    "text": "Se $a_1=2$ e $a_{n+1}=3a_n-1$, determine $a_3$.",
    "type": "self-check",
    "explanation": "O segundo termo é $5$ e o terceiro é $3\\cdot5-1$.",
    "number": 2,
    "answer": "$14$."
  },
  {
    "id": "progressions-patterns-question-3",
    "lessonId": "progressions-patterns",
    "text": "A regra $a_{n+1}=a_n$ define uma única sequência?",
    "type": "self-check",
    "explanation": "Toda sequência constante a satisfaz. Falta indicar o primeiro termo.",
    "number": 3,
    "answer": "Não."
  },
  {
    "id": "progressions-patterns-question-4",
    "lessonId": "progressions-patterns",
    "text": "Qual é o coeficiente de $a^3b^2$ em $(a+b)^5$?",
    "type": "self-check",
    "explanation": "Escolha duas das cinco posições para a parcela $b$. A conta é $5\\cdot4/2=10$.",
    "hint": "Conte apenas a posição dos dois fatores iguais a $b$.",
    "number": 4,
    "answer": "$10$."
  },
  {
    "id": "progressions-patterns-question-5",
    "lessonId": "progressions-patterns",
    "text": "Ache o termo com $x^2$ em $(x-2)^5$.",
    "type": "self-check",
    "explanation": "Escolha $x$ em duas posições e $-2$ nas outras três. O termo é $\\binom52 x^2(-2)^3$.",
    "hint": "O sinal depende de quantos fatores $-2$ entram no produto.",
    "number": 5,
    "answer": "$-80x^2$."
  },
  {
    "id": "progressions-patterns-question-6",
    "lessonId": "progressions-patterns",
    "text": "Quanto vale a soma de todos os coeficientes de $(1+x)^n$?",
    "type": "self-check",
    "explanation": "Em $x=1$, cada monômio vale seu coeficiente. A expressão original dá $(1+1)^n$.",
    "hint": "Procure uma entrada que torne todas as potências iguais a um.",
    "number": 6,
    "answer": "$2^n$."
  }
];
