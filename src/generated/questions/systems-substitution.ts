/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.questions.md.

import type { Question } from '../../types';

export const QUESTIONS: Question[] = [
  {
    "id": "systems-substitution-question-1",
    "lessonId": "systems-substitution",
    "text": "Se $x=5-y$, reescreva $2x+y=8$ só com $y$.",
    "type": "self-check",
    "explanation": "Os parênteses indicam que todo o valor de $x$ entra duas vezes.",
    "number": 1,
    "answer": "$2(5-y)+y=8$."
  },
  {
    "id": "systems-substitution-question-2",
    "lessonId": "systems-substitution",
    "text": "Resolva $x=3y$ e $2x-y=10$.",
    "type": "self-check",
    "explanation": "Temos $6y-y=10$, logo $y=2$. A primeira equação dá $x=6$.",
    "number": 2,
    "answer": "$(6,2)$."
  },
  {
    "id": "systems-substitution-question-3",
    "lessonId": "systems-substitution",
    "text": "Substituir produz $0=0$ em $y=x+1$ e $2y=2x+2$. Qual é a solução?",
    "type": "self-check",
    "explanation": "A identidade aceita todo $x$, mas a primeira equação ainda determina $y$.",
    "number": 3,
    "answer": "Todos os pares $(t,t+1)$, com $t$ real."
  },
  {
    "id": "systems-substitution-question-4",
    "lessonId": "systems-substitution",
    "text": "Elimine $y$ em $x+2y=9$ e $3x-y=6$.",
    "type": "self-check",
    "explanation": "Some à primeira o dobro da segunda. Depois use $3x-y=6$ para recuperar $y$.",
    "hint": "Procure o múltiplo de $-y$ que cancela $2y$.",
    "number": 4,
    "answer": "$7x=21$, portanto $x=3$ e $y=3$."
  },
  {
    "id": "systems-substitution-question-5",
    "lessonId": "systems-substitution",
    "text": "Compare as expressões de $y$ em $y=4x-5$ e $y=2x+1$. Qual é o par?",
    "type": "self-check",
    "explanation": "Da igualdade $4x-5=2x+1$ vem $2x=6$. Substitua $x=3$ em $2x+1$ para obter $7$.",
    "hint": "Os dois membros direitos descrevem um mesmo valor.",
    "number": 5,
    "answer": "$(3,7)$."
  }
];
