/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.questions.md.

import type { Question } from '../../types';

export const QUESTIONS: Question[] = [
  {
    "id": "affine-problems-question-1",
    "lessonId": "affine-problems",
    "text": "Um tanque de $80$ litros perde $5$ litros por minuto sem reposição. Dê a regra até esvaziar.",
    "type": "self-check",
    "explanation": "O volume inicial é $80$ e a taxa é negativa. A condição $V(t)\\ge0$ limita o intervalo.",
    "number": 1,
    "answer": "$V(t)=80-5t$, com $0\\le t\\le16$."
  },
  {
    "id": "affine-problems-question-2",
    "lessonId": "affine-problems",
    "text": "A tarifa afim é $17$ para duas unidades e $26$ para cinco. Quanto custa uma unidade?",
    "type": "self-check",
    "explanation": "A taxa é $9/3=3$. Retire $3$ do preço de duas unidades.",
    "number": 2,
    "answer": "$14$."
  },
  {
    "id": "affine-problems-question-3",
    "lessonId": "affine-problems",
    "text": "Os valores $4,8,15$ nas entradas $1,2,3$ admitem uma só função afim?",
    "type": "self-check",
    "explanation": "Acréscimos iguais nas entradas produzem aumentos diferentes, $4$ e $7$.",
    "number": 3,
    "answer": "Não."
  }
];
