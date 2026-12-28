/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.questions.md.

import type { Question } from '../../types';

export const QUESTIONS: Question[] = [
  {
    "id": "spatial-volume-question-1",
    "lessonId": "spatial-volume",
    "text": "Um prisma tem base triangular de base $6$ e altura $4$. A distância entre as bases do prisma é $7$. Qual o volume?",
    "type": "self-check",
    "explanation": "A área triangular é $6\\cdot4/2=12$. Multiplique por $7$.",
    "number": 1,
    "section": "Volume de Prismas e Cilindros",
    "answer": "$84$."
  },
  {
    "id": "spatial-volume-question-2",
    "lessonId": "spatial-volume",
    "text": "Com altura fixa, o volume de um cilindro duplica ao dobrarmos o raio?",
    "type": "self-check",
    "explanation": "A área de cada corte paralelo à base passa de $\\pi r^2$ para $\\pi(2r)^2=4\\pi r^2$.",
    "number": 2,
    "section": "Volume de Prismas e Cilindros",
    "answer": "Quadruplica."
  },
  {
    "id": "spatial-volume-question-3",
    "lessonId": "spatial-volume",
    "text": "Um prisma reto de base retangular de área $12$ sofre um corte plano acima da base. As alturas extremas são $2$ e $8$. Qual o volume da parte inferior?",
    "type": "self-check",
    "explanation": "O centro da base tem altura $(2+8)/2=5$. O emparelhamento de pontos opostos permite multiplicar essa média pela área $12$.",
    "hint": "A base retangular tem simetria central.",
    "number": 3,
    "section": "Volume de Prismas e Cilindros",
    "answer": "$60$ unidades cúbicas."
  },
  {
    "id": "spatial-volume-question-4",
    "lessonId": "spatial-volume",
    "text": "Em um tronco de cone de altura $6$, os raios valem $3$ e $1$. Calcule o volume.",
    "type": "self-check",
    "explanation": "A expressão é $(6\\pi/3)(9+3+1)$. A parcela entre os quadrados é o produto dos raios.",
    "hint": "Use a fórmula do tronco, com dois raios distintos.",
    "number": 4,
    "section": "Volume de Prismas e Cilindros",
    "answer": "$26\\pi$."
  },
  {
    "id": "spatial-volume-question-5",
    "lessonId": "spatial-volume",
    "text": "Uma pirâmide perde a ponta por corte paralelo à base na metade da altura. Que fração do volume permanece?",
    "type": "self-check",
    "explanation": "A ponta tem metade da altura original e um quarto da área da base. Seu volume é um oitavo do volume inicial.",
    "hint": "Compare separadamente a altura e a área da base da ponta.",
    "number": 5,
    "section": "Volume de Prismas e Cilindros",
    "answer": "$7/8$."
  }
];
