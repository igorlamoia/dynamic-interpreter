# Roteiro de fala: defesa do TCC II (Victor)

Apresentação `victor_tcc2.pptx`, 29 slides. Defesa na sexta, 04/12/2026, às 9h00.

**Tempo previsto: cerca de 16 min de fala.** Na prévia de 03/12 o tempo acabou antes das considerações finais, por isso o roteiro ficou mais curto e há uns 4 min de folga para pausas e imprevistos.

Como usar:

- O texto é para ser falado, não lido palavra por palavra.
- Cada slide traz o **tempo dele** e, entre colchetes, o **relógio acumulado ao fim do slide**.
- **Pontos de controle:** fim do slide 11 (Metodologia) em até **6:00**; fim do slide 21 (correção automática) em até **10:50**. Se estiver atrasado, use os cortes do final.
- O mesmo texto está nas notas do apresentador de cada slide.

---

## Abertura (0:00 a 1:15)

### Slide 1: Capa (15 s) [0:15]

> Bom dia a todos. Sou o Victor de Souza Vilela da Silva e apresento o trabalho "Interpretador dinâmico para ensino de programação", orientado pelo professor Luís Augusto Mattos Mendes e coorientado pelo professor Eduardo Gabriel Reis Miranda.

### Slide 2: Divisão de responsabilidades, diagrama (20 s) [0:35]

> O trabalho foi feito em dupla com o Igor. O núcleo do interpretador, em destaque no centro, fizemos juntos. A interface web, a IDE, ficou com o Igor. A API em FastAPI e o banco de dados ficaram comigo.

### Slide 3: Divisão de responsabilidades, tabela (30 s) [1:05]

> A primeira coluna é o que fizemos em conjunto. O Igor aprofundou a IDE, o Monaco Editor com a personalização, a integração com o interpretador e a avaliação de usabilidade com os estudantes. Eu aprofundei as análises léxica e sintática, a geração e a execução do código intermediário, o back-end e a validação técnica do interpretador. É desse recorte que trata esta apresentação.

### Slide 4: Sumário (10 s) [1:15]

> A apresentação segue a ordem do volume, da introdução às considerações finais.

---

## Contexto (1:15 a 6:00)

### Slide 5: Introdução (50 s) [2:05]

> Quem começa a programar precisa pensar no algoritmo e, ao mesmo tempo, acertar a escrita da linguagem. Um ponto e vírgula faltando ou uma palavra reservada errada impede a tradução, e o aluno nem vê o algoritmo rodar. Stefik e Siebert mostraram que escolhas de sintaxe afetam o desempenho de iniciantes. O Portugol Studio usa um vocabulário fixo em português e o Scratch troca o texto por blocos. Nós propomos deixar o próprio estudante escolher a sintaxe. Daí a pergunta de pesquisa:
>
> *(ler o quadro)* "Em que medida a personalização da sintaxe da linguagem pelo próprio estudante contribui para reduzir a barreira de aprendizagem enfrentada no primeiro contato com a programação?"

### Slide 6: Objetivos (35 s) [2:40]

> O objetivo geral foi projetar e desenvolver um interpretador dinâmico, integrado a uma IDE web, em que o usuário personaliza a sintaxe e o vocabulário da linguagem. Os seis objetivos específicos vão da especificação da gramática ao protocolo de avaliação, passando pelas análises, pela implementação no navegador, pela integração e pelos testes. Os seis foram cumpridos.

### Slide 7: Referencial teórico (40 s) [3:20]

> O referencial está organizado em três frentes, as mesmas três seções do capítulo 2 do volume.
>
> - **Compiladores**: as fases de análise e síntese, a análise léxica, a descida recursiva, a análise semântica e o código de três endereços.
> - **Engenharia de software**: o desenvolvimento iterativo do XP, os testes automatizados com TDD, a Arquitetura Limpa, o Clean Code e o FastAPI.
> - **Softwares educativos**: plataformas educativas como apoio ao ensino, com Benedetti e a Mind Makers.

### Slide 8: Níveis de teste (40 s) [4:00]

> Dentro da engenharia de software, o referencial define o que cada nível de teste valida, pela pirâmide de testes de Aniche:
>
> - O **teste de unidade** valida uma parte pequena do código isolada; aqui, cada scanner do analisador léxico.
> - O **teste de integração** valida a comunicação entre componentes; aqui, as fases do núcleo juntas aceitando ou rejeitando programas inteiros, e as rotas do back-end com um banco de teste.
> - O **teste de ponta a ponta** valida o sistema inteiro pela interface, como o usuário usaria.

### Slide 9: Trabalhos relacionados (45 s) [4:45]

> A seleção foi intencional, não sistemática. O Portugol Studio e o Quorum oferecem linguagens para iniciantes, mas com sintaxe fixa. O Beecrowd é um juiz online de exercícios. O Laila e o chibicc são do ensino de compiladores: o Laila foi usado com turmas de Ciência da Computação para o aluno escrever analisadores com FLEX e Bison, e o chibicc é um compilador C estudado pelo código-fonte. Neles a gramática é o objeto de estudo, e não a linguagem em que o aluno programa. A nossa plataforma reúne a configuração da linguagem, os tokens, o código intermediário e a correção automática na mesma IDE.

### Slide 10: Solução proposta (55 s) [5:40]

> A solução é uma IDE web com um núcleo de tradução e execução em TypeScript. É dinâmica porque a configuração da linguagem chega junto com o código a cada análise, sem recompilar a aplicação.
>
> O usuário redefine palavras-chave, operadores escritos como palavra, booleanos, delimitadores de bloco e terminador. O limite é preciso: não se criam regras de gramática nem se muda o que uma operação faz. A linguagem é um subconjunto imperativo que cobre as construções de uma disciplina introdutória de programação; não tem registros, orientação a objetos nem múltiplos arquivos.
>
> *(apontar)* Os dois programas fazem a mesma coisa: um com int, if e chaves, o outro com numero_inteiro, se, inicio e fim.

### Slide 11: Metodologia (20 s) [6:00]

> A pesquisa é aplicada, qualitativa e quantitativa, exploratória e descritiva, segundo Prodanov e Freitas. O desenvolvimento seguiu o Método de Engenharia, definido em seis etapas executadas de forma incremental: os erros encontrados nos testes, na etapa 4, viravam correções na etapa 5 e um novo incremento na etapa 3.

---

## Modelagem (6:00 a 8:20)

### Slide 12: Diagrama de Casos de Uso: acesso e IDE (25 s) [6:25]

> Dividi o diagrama de casos de uso em dois para caber na tela; no volume ele está inteiro. Neste primeiro estão o Visitante, que usa a plataforma sem login, e o Usuário autenticado. Os dois usam os sete casos do ambiente de programação: criar e ativar a linguagem, editar, gerenciar arquivos, executar, inspecionar tokens e código intermediário e depurar. São esses que acionam o núcleo. Só o Visitante se cadastra e se autentica; só o Usuário autenticado gerencia o perfil e compartilha linguagens.

### Slide 13: Diagrama de Casos de Uso: turmas e exercícios (20 s) [6:45]

> No segundo, Aluno e Professor são especializações do Usuário autenticado, por isso a seta de herança. O Aluno ingressa em turma, consulta as listas, submete soluções e consulta o veredito. O Professor gerencia turmas, membros, exercícios com casos de teste e listas, vincula a linguagem ao exercício e avalia as submissões. Desses casos saíram 20 requisitos funcionais e 8 não funcionais.

### Slide 14: Requisitos (25 s) [7:10]

> Aqui estão os requisitos. Em negrito estão os que dependem diretamente do núcleo: executar com terminal, mostrar tokens e código intermediário, execução passo a passo, relatar erros e corrigir as submissões automaticamente. Nos não funcionais, os ligados ao núcleo são a autonomia de execução, a latência, porque a execução não passa pelo servidor, e a testabilidade.

### Slide 15: Arquitetura (45 s) [7:55]

> A arquitetura é um monorepo com o pacote compiler, a IDE e o backend. O mesmo pacote compiler roda em dois lugares. No navegador, a IDE executa o Lexer, o TokenIterator, o Emitter e o Interpreter, com terminal e depuração. No servidor Next.js, o mesmo núcleo traduz a submissão e roda os casos de teste com entrada simulada. O FastAPI cuida de autenticação, turmas, exercícios e submissões, e grava no PostgreSQL.

### Slide 16: Banco de dados (25 s) [8:20]

> O banco tem onze tabelas, agrupadas aqui por assunto. As duas centrais para o núcleo são languages, que guarda a configuração personalizada, e submissions, que guarda o código, a linguagem usada e o resultado de cada caso de teste.

---

## Desenvolvimento (8:20 a 10:50)

### Slide 17: Núcleo de tradução e execução (1 min) [9:20]

> Antes da análise, a configuração é validada: cada palavra precisa ter forma de identificador, sem duplicatas e sem colidir com palavras reservadas ou delimitadores.
>
> Depois vêm cinco fases. A análise léxica usa uma fábrica que escolhe o scanner de cada trecho e aplica o vocabulário configurado. A sintática é por descida recursiva, uma função por produção da gramática. A semântica verifica declarações, tipos, atribuições e retornos. O Emitter gera as instruções de três endereços, e o interpretador as executa, com limite de cem mil passos contra laços infinitos.
>
> A decisão central está embaixo: a personalização termina no léxico. O token de "se" tem o mesmo tipo do token de "if", então as fases seguintes não sabem qual vocabulário foi usado.

### Slide 18: Análise léxica na IDE (25 s) [9:45]

> Esta é a análise léxica na plataforma publicada. Cada token aparece com a classe, a linha, a coluna e o lexema, no vocabulário que o usuário escolheu.

### Slide 19: Depuração passo a passo (25 s) [10:10]

> Esta é a depuração passo a passo: o editor destaca a instrução em execução, há pontos de parada, e o painel mostra o valor de cada variável a cada passo.

### Slide 20: Erro sintático (20 s) [10:30]

> Num erro sintático, a mensagem indica linha, coluna e o lexema encontrado. Ela ainda nomeia o token pela palavra canônica, "print", mesmo quando o aluno escreveu "escreva"; é uma limitação.

### Slide 21: Correção automática (20 s) [10:50]

> Na submissão de um exercício, os casos de teste rodam no servidor com a linguagem configurada pelo próprio aluno, e ele vê o resultado de cada caso.

---

## Testes (10:50 a 14:45)

### Slide 22: Planejamento e realização dos testes (40 s) [11:30]

> Os testes foram divididos em dois blocos.
>
> - **Bloco A, testes automatizados**, que verificam o funcionamento técnico. A amostra são casos de teste: 243 no núcleo, com Vitest, e 188 no back-end, com pytest. Eles rodam no GitHub Actions, e a implantação só acontece se passarem.
> - **Bloco B, testes com usuários**, que verificam usabilidade e percepção. São dois: o teste de usabilidade com 8 especialistas e a comparação A/B com 18 estudantes.

### Slide 23: Teste com especialistas: o que foi avaliado (50 s) [12:20]

> Os especialistas são oito professores e profissionais que atuam ou já atuaram com programação, como docentes ou desenvolvedores. Eles responderam a um formulário on-line entre 1 e 9 de novembro, avaliando a ferramenta pensando num aluno em primeiro contato com programação.
>
> Dos resultados, destaco quatro indicadores, e aqui está o que cada um avalia. O SUS, de Brooke, mede a facilidade de uso percebida: são dez afirmações que viram um escore de 0 a 100, e a média de referência é 68. O UEQ-S, de Schrepp, avalia a impressão geral sobre o produto com oito pares de adjetivos opostos, como ineficiente ou eficiente, de menos 3 a mais 3, e separa a qualidade prática do prazer de uso.
>
> Os outros dois são itens do bloco de qualidade técnica, que escrevemos para o projeto, de 1 a 5. Um pergunta se a ferramenta respondeu de forma rápida e estável, que é o desempenho percebido do núcleo. O outro pergunta se o código intermediário exibido corresponde ao que o programa executa. Esse testa a premissa central do trabalho: o código mostrado ao aluno é o mesmo que o interpretador consome.

### Slide 24: Teste com especialistas: resultados (50 s) [13:10]

> Este é o resultado do teste de usabilidade do bloco B, e embaixo de cada número está a leitura dele. O SUS médio foi 75,6: fica acima da média de referência de 68 e acima de 70, que Bangor e colegas tratam como aceitável. O UEQ-S geral foi 1,83; o manual do UEQ considera positivo o que passa de 0,8, e as duas dimensões, a prática e a de prazer de uso, ficaram parecidas. Resposta rápida e estável teve 4,88 de 5, o que confirma na percepção o requisito de latência, já que a execução não vai ao servidor. E a correspondência entre código intermediário e execução teve 4,83: não contradiz a premissa central, mas só quatro especialistas disseram ter visto o código intermediário.
>
> Contra: entre os que lecionam, a intenção de adotar numa disciplina introdutória ficou em 3,00, e os especialistas se dividiram sobre a migração para linguagens de mercado.

### Slide 25: Comparação A/B com estudantes (50 s) [14:00]

> Este é o resultado da comparação A/B do bloco B, com 18 estudantes do primeiro ano do curso técnico em Informática, em 3 de novembro. Quinze concordaram que ver os tokens ajuda a entender como o computador lê o código, e onze acharam a versão em português mais fácil.
>
> O que isso mostra: o público-alvo vê valor nos tokens, que é justamente a fase que diferencia este núcleo das ferramentas existentes, e prefere a escrita em português, na mesma direção do Portugol Studio. O que não mostra: que escolher o próprio vocabulário ajuda, porque a versão em português foi definida por nós; nem redução da barreira, porque não houve tarefa medida. E quase todos já programavam; o único iniciante achou as duas versões difíceis.

*(Atenção: dizer "primeiro ano do curso técnico em Informática". O curso é anual: não falar em período, semestre nem "técnico em programação".)*

### Slide 26: O que os resultados mostram (45 s) [14:45]

> Juntando os dois blocos, separo o que os dados sustentam do que ainda é opinião.
>
> - **Sustentado:** o núcleo funciona como projetado, com os testes automatizados aprovados, resposta rápida e nenhum erro de tradução relatado; a usabilidade é aceitável e a experiência, positiva.
> - **Indício:** os especialistas acham plausível que escolher as palavras-chave reduza a barreira, com 3,88 de 5, e os estudantes preferem o português e valorizam os tokens. Ainda é opinião.
> - **Contra ou em aberto:** a intenção de adoção em 3,00, o risco na migração para linguagens de mercado e a falta de medida de aprendizagem.
>
> Então, respondendo à pergunta de pesquisa: a solução funciona e foi bem aceita, mas o efeito da personalização sobre a barreira de aprendizagem ainda não foi medido.

---

## Fechamento (14:45 a 16:05)

### Slide 27: Considerações finais (30 s) [15:15]

> Os seis objetivos específicos foram cumpridos: a gramática foi especificada, as análises projetadas, o interpretador roda no navegador, está integrado à IDE e ao back-end, publicado com 243 testes do núcleo e 188 do back-end aprovados, e o protocolo de avaliação foi aplicado. O trabalho entrega o artefato que permite investigar a pergunta de pesquisa.

### Slide 28: Limitações e trabalhos futuros (40 s) [15:55]

> A principal limitação é não haver medida de aprendizagem. As amostras são pequenas, a coleta não passou pelo comitê de ética e, com os menores, faltou o consentimento dos responsáveis. No núcleo, as mensagens de erro usam a palavra canônica e não sugerem correção, e faltam registros e orientação a objetos.
>
> O trabalho futuro principal é um estudo com tarefas equivalentes nos dois vocabulários, medindo acertos, tempo e erros, aprovado antes pelo comitê de ética.

### Slide 29: Obrigado e perguntas (10 s) [16:05]

> Agradeço à banca, aos professores Luís e Eduardo e ao Igor. Fico à disposição para as perguntas.

---

## Se o tempo apertar

Se o slide 11 terminar depois de 6:00, ou o 21 depois de 10:50, corte nesta ordem:

1. **Slide 14 (requisitos):** diga só "os em negrito dependem do núcleo" e passe (economiza 15 s).
2. **Slides 18 a 21 (capturas):** uma frase por slide (economiza 30 s).
3. **Slide 8 (níveis de teste):** diga só os três níveis, sem os exemplos (economiza 20 s).
4. **Slide 9 (trabalhos relacionados):** diga só que nenhuma das ferramentas deixa o estudante redefinir a sintaxe da linguagem em que programa (economiza 25 s).

**Não corte** os slides 2 e 3 (divisão), 17 (decisão central do núcleo), 22 (os dois blocos de teste), 23 (o que cada indicador avalia), 26 (análise dos resultados) e as ressalvas dos slides 24 e 25. **Chegue às considerações finais.**
