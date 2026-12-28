/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.md.

export const CONTENT = "# Taxa média e taxa instantânea\n\nUm móvel percorre uma reta com posição $s(t)$ em metros e tempo em segundos. A velocidade média no intervalo de $t$ a $t+h$ é a variação de posição dividida pelo tempo decorrido, $[s(t+h)-s(t)]/h$ para $h>0$.\n\nSe esse quociente tem um limite comum para incrementos positivos e negativos tendendo a zero, o limite define a velocidade instantânea num instante interior.\n\n## Exemplo resolvido\n\nPara $s(t)=t^2$, em $t=3$ temos $[(3+h)^2-9]/h=(6h+h^2)/h=6+h$ com $h\\ne0$. No intervalo de 3 a 4 a média é 7. Em intervalos cada vez menores perto de 3, o quociente tende a 6 metros por segundo.\n\nSubstituir $h=0$ no quociente original causa divisão por zero. Cancelar para $h\\ne0$ primeiro é o que permite examinar a aproximação.";
