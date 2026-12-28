# Como estudar no Exponencial

## Encontrar uma explicação

No [índice da teoria](https://osdeving.github.io/exponencial/?indice), escreva o assunto ou abra um dos tópicos. A busca considera os títulos, os objetivos, os subtítulos e os termos em negrito. Ela aceita palavras sem acento. Toque no subtítulo para chegar ao trecho desejado. O botão de voltar do navegador recupera a busca.

Por exemplo, abra [a prova da fatoração única](https://osdeving.github.io/exponencial/?leitura=fundamentos-aritmetica-05&secao=existencia-e-unicidade-da-fatoracao-em-primos). Em **Seções da aula**, passe para as equações diofantinas. A barra de endereço passa a mostrar o link dessa seção. Guarde-o nos favoritos para retomar o argumento em outro dia. Essa forma de consulta não altera o progresso.

## Consulta e avaliação

A leitura segue a ordem das aulas de cada tópico. Para consultar uma aula isolada durante uma revisão, ative **Consulta livre** na página inicial. Abrir uma aula não concede pontos. A opção **Retomar ordem das aulas** restaura a sequência anterior.

A prática de uma aula apresenta até dez questões. A lista avança quando se salva a tentativa e recomeça ao chegar ao fim. A aprovação considera o bloco respondido, com o corte definido em `src/lib/learning.ts`. Concluir uma sessão de uma lista longa não significa que todas as questões foram respondidas.

Quando o gabarito é um número ou uma fração isolada, **Conferir valor sem revelar** compara os valores exatos. Para questões abertas, o estudante compara seu argumento com a solução comentada. Uma prova em prosa continua a exigir leitura crítica. Dê por resolvida uma questão depois de justificar o método e corrigir as contas.

## Ler uma demonstração e conferir a tentativa

O sumário **Seções da aula** permite saltar para uma parte do texto. Nos blocos **Tente resolver**, escreva sua tentativa no rascunho e abra **Conferir o raciocínio** para comparar as justificativas. Essa consulta não muda a nota. **Leituras de apoio** reúne as seções abertas do tópico e o link para a [comparação curricular](cobertura.md).

Uma URL com `?leitura=ID` abre a teoria para consulta sem mudar a preferência de acesso nem marcar recuperação. Se houver pré-requisito pendente, a avaliação continua indisponível. O endereço com `?aula=ID` conserva o percurso normal.

Na aula **Fração geratriz**, escreva a parte inteira, o anteperíodo e um bloco de repetição, mantendo zeros à esquerda. Avance pelas etapas e só depois use **Conferir pela divisão**. O programa calcula a fração exata e destaca as casas que se repetem. Abra o [treino de dízimas](https://osdeving.github.io/exponencial/?treino=geratriz) para resolver outros casos.

## Treino por etapas

Na página inicial ou na abertura de uma aula, escolha **Treinar por etapas**. O seletor reúne técnicas por área. É possível alternar o tamanho dos números e pedir novas questões. Mudar de faixa inicia outra questão.

1. Indique a regra que justifica o primeiro passo.
2. Resolva uma conta por vez. A resposta admite operações numéricas exatas. Um erro de sintaxe ou uma tentativa que precisa de ajuste mantém as etapas anteriores.
3. Use **Explorar** para manipular uma representação relacionada ou escolha outro experimento no seletor. O experimento parte de um exemplo próprio.
4. Em **Revisar**, acompanhe as escolhas sem ajuda, consultas e contas ajustadas. A aba **Provas** reúne enunciados mais longos de vestibular e concurso, com problemas originais.

O sistema registra o que observou. Um valor incorreto depois da escolha da regra não permite afirmar a causa do erro. Conta como ajuste de cálculo e preserva o registro da escolha. Consultar a resposta ou mudar a regra reduz o intervalo de revisão. Os intervalos de acertos independentes são 1, 3, 7, 14 e 30 dias. Esse treino não altera a nota das aulas.

## Aplicativo instalado

Abra a versão publicada no HTTPS do próprio Exponencial. Use **Instalar Exponencial** se o navegador oferecer a opção. No iPhone ou iPad, abra o site no Safari e use **Compartilhar** e **Adicionar à Tela de Início**. O navegador decide quando oferecer a instalação.

Conclua o primeiro carregamento conectado. Quando a instalação do cache terminar, a página inicial indica que as aulas estão disponíveis sem conexão. O pacote inclui as lições, os enunciados, as fontes, as figuras e os laboratórios. Links externos continuam a precisar da internet. Quando houver uma atualização, termine a atividade antes de aceitar o recarregamento.

As anotações e o treino ficam no aparelho. Navegadores diferentes e algumas instalações na tela inicial podem ter armazenamento separado. O arquivo JSON do painel contém o progresso das aulas, mas não guarda o treino por técnica nem as anotações. Para levar um desenho a outro aparelho, use **Baixar página em PNG** no caderno. Limpar os dados do site pode apagar o histórico e o caderno.

## Manutenção

- A teoria e as questões fixas são os próprios Markdown de `src/content`. Cada nova questão precisa de identificador estável e resposta verificável. Ao trocar uma questão por outra, use um número novo para evitar associar rascunhos antigos a uma pergunta diferente.
- As regras do treino, o verificador e o agendamento estão em `src/lib/fluency.ts`. Os geradores e a associação às aulas ficam em `src/content/fluency`. Use `generate(skill, seed, level)` para reproduzir a sequência de valores e de alternativas.
- Os experimentos usam descrições em `src/content/fluency/labs.ts` e componentes em `src/components/studio/labs`. As folhas vetoriais e a leitura dos rascunhos antigos estão em `src/components/study-tools/ink`.
- Execute `npm ci` e `npm run dev` para edição. Rode `npm run validate` antes da publicação. Para testar a instalação local, faça o build e use `npm run preview` no endereço localhost. O servidor de desenvolvimento não ativa o cache do aplicativo.
- O fluxo de publicação usa a base `/exponencial/`. No build do Vite, cada tópico gera seu próprio arquivo de teoria e questões. Imagens do conteúdo usam a mesma base do manifesto. A atualização só é aplicada ao recarregar.

Os testes verificam a associação dos itens curriculares, a presença de texto e gabaritos, a renderização das fórmulas e a consistência dos geradores. A cobertura do catálogo é um indicador de organização editorial. Continuam úteis a revisão matemática independente e a ampliação de exemplos onde uma mesma aula reúne muitos assuntos.

## Referências para estudo

Os textos e novos exercícios foram escritos para a plataforma. As referências abaixo orientam a seleção de problemas e permitem comparar outras apresentações.

- Hygino H. Domingues, *Fundamentos de aritmética*, Atual, 1991. As aulas de Fundamentos de aritmética trazem a indicação de leitura por assunto.
- Portal da OBMEP, [números racionais](https://portaldaobmep.impa.br/uploads/material_teorico/83e27izjxhs8g.pdf), [álgebra](https://portaldaobmep.impa.br/uploads/material_teorico/4z0sg997z5s0g.pdf), [ciclo trigonométrico](https://portaldaobmep.impa.br/index.php/modulo/ver?modulo=29&tipo=1) e [geometria](https://portaldaobmep.impa.br/index.php/modulo/lista?serie=7).
- PIC da OBMEP, [Métodos de Contagem e Probabilidade](https://server11.obmep.org.br/docs/apostila2.pdf).
- IFMG, [Conjuntos](https://edumat.ouropreto.ifmg.edu.br/wp-content/uploads/sites/12/2018/06/apostila-matematica-1-01-CONJUNTOS-cassio.pdf).
- IBGE Educa, [Principais tipos de gráficos para a educação básica](https://educa.ibge.gov.br/jovens/materias-especiais/20773-tipos-de-graficos-no-ensino.html).
- OpenStax, *Calculus Volume 1*, [limites](https://openstax.org/books/calculus-volume-1/pages/2-key-concepts) e [integração](https://openstax.org/books/calculus-volume-1/pages/5-key-concepts).
