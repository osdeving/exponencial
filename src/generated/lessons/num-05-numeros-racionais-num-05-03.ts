/* eslint-disable */
// Arquivo gerado automaticamente por scripts/generate-content-manifest.mjs
// Edite os arquivos em src/content/**/*.md.

export const CONTENT = "# Dízima finita e dízima periódica\n\nAo dividir por $b>0$, os únicos restos possíveis são $0,1,\\ldots,b-1$. Se surgir zero, a expansão termina. Caso contrário, algum resto reaparece e produz a mesma sequência de algarismos, pois o próximo passo só depende do resto atual.\n\nUma fração reduzida tem escrita finita exatamente quando seu denominador divide alguma potência de 10. Como $10^k=2^k5^k$, isso equivale a ter apenas os fatores primos 2 e 5 no denominador, admitindo também o denominador 1.\n\n## Exemplo resolvido\n\nPara $1/6$, dividir 10 por 6 dá 1 e resto 4. Dividir 40 por 6 dá 6 e resto 4. A partir daqui voltamos à mesma divisão. Logo $1/6=0{,}1\\overline6$.\n\nVer um fator 3 em $3/12$ antes de reduzir engana. O denominador efetivo é 4 e o decimal termina.";
