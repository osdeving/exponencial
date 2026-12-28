/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.questions.md.

import type { Question } from '../../types';

export const QUESTIONS: Question[] = [
  {
    "id": "polygons-properties-question-1",
    "lessonId": "polygons-properties",
    "text": "De um único vértice de um heptágono convexo saem quantas diagonais?",
    "type": "self-check",
    "explanation": "Dos $7$ vértices, retire o de partida e os dois vizinhos, que dão lados. Restam $7-3=4$ destinos.",
    "number": 1,
    "section": "Classificação de Polígonos",
    "answer": "$4$."
  },
  {
    "id": "polygons-properties-question-2",
    "lessonId": "polygons-properties",
    "text": "Um retângulo de lados $2$ e $5$ é um polígono regular?",
    "type": "self-check",
    "explanation": "Os ângulos são todos retos, mas os comprimentos diferem. A regularidade exige simultaneamente lados iguais e ângulos iguais.",
    "number": 2,
    "section": "Classificação de Polígonos",
    "answer": "Não."
  },
  {
    "id": "polygons-properties-question-3",
    "lessonId": "polygons-properties",
    "text": "Quantas diagonais distintas possui um hexágono convexo?",
    "type": "self-check",
    "explanation": "Cada um dos $6$ vértices permite $6-3=3$ destinos. Contamos $18$ ligações orientadas. Cada diagonal aparece nos dois sentidos, então dividimos por $2$.",
    "number": 3,
    "section": "Classificação de Polígonos",
    "answer": "$9$."
  },
  {
    "id": "polygons-properties-question-4",
    "lessonId": "polygons-properties",
    "text": "Qual o ângulo central entre vértices consecutivos de um decágono regular?",
    "type": "self-check",
    "explanation": "Os dez ângulos iguais totalizam $360^\\circ$.",
    "hint": "Conte os triângulos com vértice no centro.",
    "number": 4,
    "section": "Classificação de Polígonos",
    "answer": "$36^\\circ$."
  },
  {
    "id": "polygons-properties-question-5",
    "lessonId": "polygons-properties",
    "text": "Um polígono regular tem área $90$ e perímetro $30$. Ache o apótema.",
    "type": "self-check",
    "explanation": "A soma das áreas dos triângulos dá $90=30a/2$. Multiplique por dois e divida por $30$.",
    "hint": "Os triângulos têm uma mesma altura.",
    "number": 5,
    "section": "Classificação de Polígonos",
    "answer": "$6$."
  }
];
