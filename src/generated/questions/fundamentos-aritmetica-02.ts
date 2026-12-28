/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.questions.md.

import type { Question } from '../../types';

export const QUESTIONS: Question[] = [
  {
    "id": "fundamentos-aritmetica-02-question-1",
    "lessonId": "fundamentos-aritmetica-02",
    "text": "Duas máquinas acumulam contagens. A primeira devolve $(a+b)+(c+d)$. A segunda devolve $(a+c)+(b+d)$. Justifique cada transformação necessária para provar que os resultados coincidem. Em qual passo é indispensável trocar a ordem?",
    "type": "self-check",
    "explanation": "A troca de $b+c$ por $c+b$ requer comutatividade. Os outros passos mudam o agrupamento.",
    "hint": "Mude o agrupamento até que b+c se torne uma subexpressão.",
    "number": 1,
    "section": "Propriedades da adição",
    "source": "Matemática do zero à criptografia · Caderno 02",
    "solution": {
      "mode": "static",
      "steps": [
        {
          "type": "markdown",
          "content": "Pela associatividade, $(a+b)+(c+d)=((a+b)+c)+d=(a+(b+c))+d$. Agora usamos a comutatividade para obter $(a+(c+b))+d$. Pela associatividade, isso vale $((a+c)+b)+d=(a+c)+(b+d)$. Mudar parênteses preserva a ordem dos termos. A troca de $b$ e $c$ exige uma justificativa adicional.\n\n**Confira sua justificativa**\n\n- Mostrei como isolar as duas parcelas centrais.\n- Distingui a troca de termos das mudanças de agrupamento."
        }
      ]
    },
    "answer": "A troca de $b+c$ por $c+b$ requer comutatividade. Os outros passos mudam o agrupamento."
  },
  {
    "id": "fundamentos-aritmetica-02-question-2",
    "lessonId": "fundamentos-aritmetica-02",
    "text": "Aqui $S(a)$ é o sucessor de $a$. Escrevemos $a<b$ se há um natural positivo $t$ tal que $a+t=b$.\n\nUm aluno sugere que entre $a$ e $S(a)$ talvez exista outro natural, desde que $a$ seja suficientemente grande. Mostre que isso nunca ocorre.",
    "type": "self-check",
    "explanation": "Nenhum natural está estritamente entre $a$ e $S(a)$.",
    "hint": "Se houvesse dois passos estritamente positivos, escreva o primeiro como um sucessor. Use a+1=S(a).",
    "number": 2,
    "section": "Relação de ordem em ℕ",
    "source": "Matemática do zero à criptografia · Caderno 02",
    "solution": {
      "mode": "static",
      "steps": [
        {
          "type": "markdown",
          "content": "Se $a<b<S(a)$, há $u,v$ naturais com $a+S(u)=b$, $b+v=S(a)$ e $v\\ne0$. Logo $a+(S(u)+v)=a+1$. Cancelando $a$, obtemos $S(u+v)=1=S(0)$. A injetividade dá $u+v=0$, o que exige $v=0$, uma contradição.\n\n**Confira sua justificativa**\n\n- Traduzi as duas desigualdades em somas com complementos positivos.\n- Justifiquei por que os complementos não podem somar 1."
        }
      ]
    },
    "answer": "Nenhum natural está estritamente entre $a$ e $S(a)$."
  },
  {
    "id": "fundamentos-aritmetica-02-question-3",
    "lessonId": "fundamentos-aritmetica-02",
    "text": "Se $ku=kv$ nos naturais, quando podemos garantir que $u=v$? Justifique sem usar divisão. Explique também por que a restrição é necessária.",
    "type": "self-check",
    "explanation": "O cancelamento é garantido para $k\\ne 0$.",
    "hint": "Se u<v, escreva v=u+S(t). Examine o termo extra no produto por k.",
    "number": 3,
    "section": "Multiplicação e distributividade",
    "source": "Matemática do zero à criptografia · Caderno 02",
    "solution": {
      "mode": "static",
      "steps": [
        {
          "type": "markdown",
          "content": "Suponha $k\\ne0$. Se $u<v$, então $kv=ku+kS(t)=ku+(kt+k)$. A parcela $kt+k$ é positiva, pois uma soma nula exigiria $k=0$. Logo $ku<kv$, contrariando a igualdade. O caso $v<u$ leva à mesma contradição com as letras trocadas. Como os naturais são comparáveis, resta $u=v$. Para $k=0$, $0\\cdot2=0\\cdot3$, embora $2\\ne3$.\n\n**Confira sua justificativa**\n\n- Demonstrei que um fator positivo preserva a desigualdade estrita.\n- Usei a comparação dos naturais para concluir a igualdade.\n- Exibi um contraexemplo para o fator zero."
        }
      ]
    },
    "answer": "O cancelamento é garantido para $k\\ne 0$."
  }
];
