/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.questions.md.

import type { Question } from '../../types';

export const QUESTIONS: Question[] = [
  {
    "id": "linear-intro-question-1",
    "lessonId": "linear-intro",
    "text": "Resolva a equação x + 9 = 14.",
    "type": "multiple-choice",
    "explanation": "Subtraia 9 dos dois lados da equação: x = 14 - 9 = 5.",
    "hint": "Para isolar x, leve o 9 para o outro lado subtraindo.",
    "number": 1,
    "options": [
      "x = 23",
      "x = 5",
      "x = 14",
      "x = 9"
    ],
    "correctAnswer": 1
  },
  {
    "id": "linear-intro-question-2",
    "lessonId": "linear-intro",
    "text": "Resolva $4x-7=2x+9$ nos reais.",
    "type": "self-check",
    "explanation": "Subtraia $2x$ de ambos os membros e some $7$. Obtemos $2x=16$. Dividir por $2$ dá $8$.",
    "hint": "Reúna primeiro os termos em $x$ de um só lado.",
    "number": 2,
    "answer": "$x=8$."
  },
  {
    "id": "linear-intro-question-3",
    "lessonId": "linear-intro",
    "text": "Em qual conjunto a equação $2x=3$ tem solução, nos inteiros ou nos racionais?",
    "type": "self-check",
    "explanation": "Dividir por dois força $x=3/2$. O quociente não é inteiro, pois $3$ não é múltiplo de $2$.",
    "hint": "A solução precisa pertencer ao conjunto indicado.",
    "number": 3,
    "answer": "Nos racionais, mas não nos inteiros."
  },
  {
    "id": "linear-intro-question-4",
    "lessonId": "linear-intro",
    "text": "Multiplicar $x=2$ por $x$ preserva as soluções?",
    "type": "self-check",
    "explanation": "A equação $x^2=2x$ vale em $x=0$. Não se pode dividir por $x$ nesse ponto para recuperar a equação inicial.",
    "hint": "Teste a entrada em que o fator multiplicativo é zero.",
    "number": 4,
    "answer": "Não. A nova igualdade aceita também zero."
  }
];
