/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.questions.md.

import type { Question } from '../../types';

export const QUESTIONS: Question[] = [
  {
    "id": "probability-combinatorics-question-1",
    "lessonId": "probability-combinatorics",
    "text": "Qual a probabilidade de saírem números iguais nesses dados?",
    "type": "self-check",
    "explanation": "Há seis pares com coordenadas iguais entre 36.",
    "number": 1,
    "source": "Exponencial · Estudo dirigido",
    "answer": "$1/6$."
  },
  {
    "id": "probability-combinatorics-question-2",
    "lessonId": "probability-combinatorics",
    "text": "Sabendo que a soma é 5, qual a chance de o primeiro dado mostrar 1?",
    "type": "self-check",
    "explanation": "Restrinja o universo aos quatro pares listados, que continuam com pesos iguais. Só um começa por 1.",
    "number": 2,
    "source": "Exponencial · Estudo dirigido",
    "answer": "$1/4$."
  },
  {
    "id": "probability-combinatorics-question-801",
    "lessonId": "probability-combinatorics",
    "text": "Qual a chance de exatamente duas caras em três lançamentos independentes de uma moeda justa?",
    "type": "self-check",
    "explanation": "Há três escolhas para a posição da coroa. Cada sequência pesa $1/8$.",
    "number": 801,
    "source": "Exponencial · Estudo dirigido",
    "answer": "$3/8$."
  },
  {
    "id": "probability-combinatorics-question-802",
    "lessonId": "probability-combinatorics",
    "text": "Em um dado honesto, sair par e sair múltiplo de 3 são eventos independentes?",
    "type": "self-check",
    "explanation": "Só o 6 satisfaz ambos. Assim $P(A\\cap B)=1/6=(1/2)(1/3)$.",
    "number": 802,
    "source": "Exponencial · Estudo dirigido",
    "answer": "Sim."
  },
  {
    "id": "probability-combinatorics-question-803",
    "lessonId": "probability-combinatorics",
    "text": "Uma moeda dá cara com probabilidade $1/3$ a cada lançamento independente. Distribua a probabilidade do número de caras em dois lançamentos.",
    "type": "self-check",
    "explanation": "Duas coroas dão $(2/3)^2$. Uma cara pode ocupar duas posições, dando $2(1/3)(2/3)$. Duas caras dão $(1/3)^2$.",
    "number": 803,
    "source": "Exponencial · Estudo dirigido",
    "answer": "0, 1 e 2 caras têm probabilidades $4/9,4/9,1/9$."
  }
];
