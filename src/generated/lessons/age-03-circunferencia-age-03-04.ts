/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.md.

export const CONTENT = "## Posições relativas entre ponto e circunferência\n\nSe a distância ao centro é $d$ e o raio é $r>0$, o sinal de $d^2-r^2=(d-r)(d+r)$ é o mesmo de $d-r$, pois $d+r>0$. Isso permite evitar a raiz quadrada.\n\nPara uma circunferência de centro $(a,b)$, calcule $S=(x-a)^2+(y-b)^2-r^2$. Um ponto interior dá $S<0$, um ponto da borda dá zero e um exterior dá $S>0$.\n\n### Teste de colisão\n\nUm disco de centro $(3,4)$ e raio $5$ recebe um clique em $(6,7)$. As duas diferenças valem $3$, logo $S=9+9-25=-7$. O clique caiu dentro. Se a borda também contar, o teste no programa é $S\\le0$.\n\nO valor $-7$ não mede a distância à borda. Trata-se de uma diferença de quadrados, em unidades de área.";
