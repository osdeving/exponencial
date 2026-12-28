/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.questions.md.

import type { Question } from '../../types';

export const QUESTIONS: Question[] = [
  {
    "id": "matrices-systems-solving-question-1",
    "lessonId": "matrices-systems-solving",
    "text": "Escreva a linha aumentada de $3x-z=2$ na ordem $x,y,z$.",
    "type": "self-check",
    "explanation": "O lugar da variável ausente recebe zero.",
    "number": 1,
    "answer": "$[3,0,-1\\mid2]$."
  },
  {
    "id": "matrices-systems-solving-question-2",
    "lessonId": "matrices-systems-solving",
    "text": "Se $L_1=[1,2\\mid4]$ e $L_2=[2,4\\mid9]$, o que mostra $L_2-2L_1$?",
    "type": "self-check",
    "explanation": "A linha resultante é $[0,0\\mid1]$.",
    "number": 2,
    "answer": "O sistema não tem solução."
  },
  {
    "id": "matrices-systems-solving-question-3",
    "lessonId": "matrices-systems-solving",
    "text": "Dê as soluções de $x+y=6$ e $2x+2y=12$.",
    "type": "self-check",
    "explanation": "Eliminar $x$ da segunda linha zera a linha inteira. Escolha livremente $y=t$.",
    "number": 3,
    "answer": "$(6-t,t)$ para todo $t$ real."
  }
];
