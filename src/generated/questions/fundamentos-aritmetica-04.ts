/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.questions.md.

import type { Question } from '../../types';

export const QUESTIONS: Question[] = [
  {
    "id": "fundamentos-aritmetica-04-question-1",
    "lessonId": "fundamentos-aritmetica-04",
    "text": "Suponha que $n=dq+r=dq'+r'$, sendo $0\\le r<d$ e $0\\le r'<d$. Mostre que $q=q'$ e $r=r'$. Subsistiria a unicidade se admitíssemos também o resto $d$?",
    "type": "self-check",
    "explanation": "Os quocientes coincidem. Admitir resto igual ao divisor quebraria a unicidade.",
    "hint": "Admitindo q'>q, compare dq'+r' com d(q+1) e este último com dq+r.",
    "number": 1,
    "section": "A divisão euclidiana",
    "source": "Matemática do zero à criptografia · Caderno 04",
    "solution": {
      "mode": "static",
      "steps": [
        {
          "type": "markdown",
          "content": "*Demonstração da unicidade.* Se os quocientes fossem distintos, um deles, digamos $q'$, seria maior que o outro. Teríamos $q'\\ge q+1$ e, portanto,\n\n$$\ndq'+r'\\ge d(q+1)=dq+d>dq+r,\n$$\n\no que é absurdo, pois os dois membros extremos são iguais a $n$. Logo $q'=q$. Cancelando $dq$ na igualdade proposta, vem $r'=r$.\n\nSe admitíssemos o resto $d$, o próprio $d$ comportaria as duas decomposições $d=d\\cdot0+d=d\\cdot1+0$.\n\n**Confira sua justificativa**\n\n- Indiquei onde intervêm as condições sobre os restos.\n- Provei a igualdade dos quocientes e, em seguida, a dos restos.\n- Dei um contraexemplo para a condição modificada."
        }
      ]
    },
    "answer": "Os quocientes coincidem. Admitir resto igual ao divisor quebraria a unicidade."
  },
  {
    "id": "fundamentos-aritmetica-04-question-2",
    "lessonId": "fundamentos-aritmetica-04",
    "text": "Em um vetor circular de comprimento $d$, procuramos o índice de $n$ entre 0 e $d-1$. Em JavaScript, o resto de um dividendo negativo pode ser negativo.\n\nPara calcular o índice de uma posição $n$ num vetor circular de comprimento $d>0$, propôs-se a expressão `(n + d) % d`, sendo ambos os operandos do tipo `BigInt`. Mostre, por um exemplo, que ela pode falhar e indique uma correção que dispense subtrações ou adições sucessivas.",
    "type": "self-check",
    "explanation": "Corrija o resto se ele for negativo. Somar o comprimento uma única vez antes do cálculo pode falhar.",
    "hint": "Se n<-d, que sinal tem n+d? Examine agora o valor de n % d antes de somar d.",
    "number": 2,
    "section": "A divisão com dividendo negativo",
    "source": "Matemática do zero à criptografia · Caderno 04",
    "solution": {
      "mode": "static",
      "steps": [
        {
          "type": "markdown",
          "content": "Para `n = -17n` e `d = 8n` a expressão se reduz a `-9n % 8n`, cujo valor é `-1n`. Calculemos primeiro `const r = n % d`. Como $-d<r<d$, basta somar $d$ a $r$ quando $r<0$. A expressão `r < 0n ? r + d : r` dá, pois, o resto euclidiano.\n\nÉ essencial distinguir o caso $r=0$. Assim, para $n=-16$ e $d=8$, o índice é 0. Somar 8 ao resto produziria um índice fora do vetor.\n\n**Confira sua justificativa**\n\n- Exibi um caso em que o índice calculado é negativo.\n- Justifiquei a correção para os restos negativos e para a divisão exata."
        }
      ]
    },
    "answer": "Corrija o resto se ele for negativo. Somar o comprimento uma única vez antes do cálculo pode falhar."
  },
  {
    "id": "fundamentos-aritmetica-04-question-3",
    "lessonId": "fundamentos-aritmetica-04",
    "text": "Divididos por 8, os números 3, 19 e $-5$ deixam o mesmo resto. Prove que, para dois inteiros $a,b$ deixarem o mesmo resto na divisão por $d>0$, é necessário e suficiente que $d\\mid(a-b)$. Os endereços 19 e $-5$ correspondem à mesma posição num vetor circular de comprimento 12?",
    "type": "self-check",
    "explanation": "Os índices coincidem se, e somente se, a diferença é múltipla do comprimento. Com comprimento 12, os dois índices são 7.",
    "hint": "Para provar a necessidade, subtraia as duas igualdades que exprimem as divisões. Para provar a suficiência, substitua b em a=b+dk por dv+r.",
    "number": 3,
    "section": "Divisibilidade em ℤ",
    "source": "Matemática do zero à criptografia · Caderno 04",
    "solution": {
      "mode": "static",
      "steps": [
        {
          "type": "markdown",
          "content": "Se $a=du+r$ e $b=dv+r$, então $a-b=d(u-v)$. Logo $d\\mid(a-b)$.\n\nReciprocamente, se $a-b=dk$ e $b=dv+r$, com $0\\le r<d$, então $a=d(v+k)+r$. Pela unicidade, o resto da divisão de $a$ por $d$ é também $r$.\n\nComo $19-(-5)=24$ é múltiplo de 12, os dois endereços correspondem à mesma posição, a de índice 7.\n\n**Confira sua justificativa**\n\n- Provei que a igualdade dos restos implica a divisibilidade da diferença.\n- Provei a recíproca, observando as condições do resto.\n- Apliquei a equivalência aos endereços dados."
        }
      ]
    },
    "answer": "Os índices coincidem se, e somente se, a diferença é múltipla do comprimento. Com comprimento 12, os dois índices são 7."
  }
];
