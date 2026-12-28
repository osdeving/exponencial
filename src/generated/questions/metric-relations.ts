/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.questions.md.

import type { Question } from '../../types';

export const QUESTIONS: Question[] = [
  {
    "id": "metric-relations-question-1",
    "lessonId": "metric-relations",
    "text": "A hipotenusa mede $25$ e a projeção de um cateto mede $9$. Ache esse cateto e a altura.",
    "type": "self-check",
    "explanation": "O cateto mede $\\sqrt{25\\cdot9}$. A outra projeção mede $16$, logo a altura é $\\sqrt{9\\cdot16}$.",
    "number": 1,
    "section": "Relações Métricas no Triângulo Retângulo",
    "answer": "$15$ e $12$."
  },
  {
    "id": "metric-relations-question-2",
    "lessonId": "metric-relations",
    "text": "A altura relativa à hipotenusa sempre a divide ao meio?",
    "type": "self-check",
    "explanation": "Se $m=n$, as igualdades $AB^2=am$ e $AC^2=an$ exigem catetos iguais. Um triângulo de lados $3,4,5$ não satisfaz isso.",
    "number": 2,
    "section": "Relações Métricas no Triângulo Retângulo",
    "answer": "Não."
  },
  {
    "id": "metric-relations-question-3",
    "lessonId": "metric-relations",
    "text": "Se $AB=5$, $AC=5$ e $BD=DC=3$, quanto mede $AD$?",
    "type": "self-check",
    "explanation": "Temos $3\\cdot25+3\\cdot25=6(d^2+9)$. Assim $d^2=16$.",
    "hint": "A mediana de um isósceles relativa à base também é uma altura.",
    "number": 3,
    "section": "Relações Métricas no Triângulo Retângulo",
    "answer": "$4$."
  },
  {
    "id": "metric-relations-question-4",
    "lessonId": "metric-relations",
    "text": "Para uma mediana com $BD=DC=m$, escreva $AD^2$ usando os lados adjacentes e $m$.",
    "type": "self-check",
    "explanation": "Na relação de Stewart, os dois pesos valem $m$. Divida os membros por $2m$ e subtraia $m^2$.",
    "hint": "Considere os dois segmentos iguais na relação geral.",
    "number": 4,
    "section": "Relações Métricas no Triângulo Retângulo",
    "answer": "$AD^2=(AB^2+AC^2)/2-m^2$."
  }
];
