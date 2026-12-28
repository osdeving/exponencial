/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.md.

export const CONTENT = "## Transformação de soma em produto\n\nDados $u,v$, ponha $m=(u+v)/2$ e $d=(u-v)/2$. Assim $u=m+d$ e $v=m-d$. Ao somar as expansões de $\\sin(m+d)$ e $\\sin(m-d)$, as parcelas com $\\sin d$ se cancelam. Resulta $\\sin u+\\sin v=2\\sin m\\cos d$.\n\nSubtraindo as expansões obtemos $\\sin u-\\sin v=2\\cos m\\sin d$. Para os cossenos, o mesmo cálculo dá $\\cos u+\\cos v=2\\cos m\\cos d$ e $\\cos u-\\cos v=-2\\sin m\\sin d$.\n\n### Uma soma que desaparece\n\nEm $\\cos110^\\circ+\\cos70^\\circ$, a média vale $90^\\circ$ e a meia diferença é $20^\\circ$. A soma vira $2\\cos90^\\circ\\cos20^\\circ=0$. O valor de $\\cos20^\\circ$ não precisa ser calculado.\n\nO fator $2$ vem das duas parcelas iguais que sobrevivem. Tome $u=v$ e confira se a fórmula da soma devolve o dobro da função.";
