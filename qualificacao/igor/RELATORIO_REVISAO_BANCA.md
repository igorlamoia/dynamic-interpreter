# Registro das observações da banca — texto de Igor

Este registro descreve o estado do texto de Igor em 11/12/2026. As páginas abaixo são as do PDF **TCCII_IGOR+GC20261203.pdf**, usado para a revisão; a paginação do PDF atual mudou. **Adotado** significa que a observação foi incorporada ao texto; **parcial** indica que a solução ainda não atende integralmente ao pedido; **não adotado** registra uma decisão de manter o conteúdo com justificativa; **futuro** indica pesquisa ou teste que não foi realizado neste TCC. As notas feitas no PDF de Victor foram consultadas apenas quando o PDF de Igor remete a elas. Nenhum arquivo da pasta de Victor foi alterado.

## 1. Comentários anotados no PDF de Igor (42)

| Nº | Página | Comentário da banca | Tratamento e justificativa | Situação |
|---:|---:|---|---|---|
| 1 | 1 | Rever “Dinâmico” no título. | O título do trabalho e o texto que aparece no PDF passaram a usar “interpretador configurável” quando descrevem essa propriedade. A pergunta principal também usa esse termo. | Adotado |
| 2 | 3 | Escrever UFCIMG sem hífen em todo o texto. | Capa, ficha e transcrição do TCLE foram padronizadas para UFCIMG, conforme orientação do autor. | Adotado |
| 3 | 6 | Resumo deve enfocar os testes da parte de Igor. | O resumo distingue implementação da IDE, testes automatizados e avaliação da interface por participantes. | Adotado |
| 4 | 6 | Cortar os dados da turma de menores por questões éticas. | A coleta com estudantes foi retirada da análise e dos resultados; a metodologia registra a exclusão e sua razão, sem usar esses dados como evidência. | Adotado |
| 5 | 6 | Esclarecer “que painel?”. | O resumo agora identifica os três professores e cinco ex-alunos de programação que responderam ao formulário. | Adotado |
| 6 | 18 | Considerar na introdução os comentários feitos no texto de Victor. | A pergunta passou a tratar da viabilidade de desenvolver e integrar a IDE; a conclusão a responde positivamente. A introdução concentra-se no que foi realizado, e o efeito pedagógico ficou como questão futura. Ver Seção 2 deste registro. | Adotado |
| 7 | 28 | A abertura da Seção 2.2 deve antecipar os assuntos das subseções. | A abertura foi reescrita para apresentar desenvolvimento iterativo, testes, arquitetura, UX e acessibilidade na ordem em que aparecem. A subseção específica sobre Next.js foi retirada posteriormente. | Adotado |
| 8 | 29 | Referenciar a pirâmide de testes. | Foi acrescentada referência à literatura da pirâmide; os níveis são definidos antes da aplicação no projeto. | Adotado |
| 9 | 30 | Usar o título “Arquitetura Limpa e Separação de Responsabilidades”. | O título foi alterado. | Adotado |
| 10 | 30 | Base da pirâmide deve ter testes unitários, não unidade e integração juntos. | A descrição separa testes de unidade, integração e ponta a ponta e situa os testes da IDE em cada nível. | Adotado |
| 11 | 31 | Quebra brusca; questiona a necessidade da subseção de Next.js. | A subseção foi retirada do referencial. As escolhas técnicas de Next.js permanecem na metodologia e na arquitetura, onde são necessárias para descrever a implementação. | Adotado |
| 12 | 31 | Melhorar a passagem para UX, interface e acessibilidade. | A passagem relaciona a escolha do framework às decisões de interface. | Adotado |
| 13 | 31 | A seção de UX citava testes onde deveria citar decisões de interface. | As decisões de interface passaram a apontar para a implementação; o instrumento de avaliação é citado separadamente. | Adotado |
| 14 | 31 | Definir WAI-ARIA. | A sigla foi expandida e os papéis, estados e propriedades foram explicados com um exemplo de diálogo. | Adotado |
| 15 | 31 | Definir WCAG. | O nome da diretriz foi expandido e sua função foi explicada. | Adotado |
| 16 | 31 | Dizer quais critérios WCAG interessam. | O texto enumera teclado, foco visível, contraste, reorganização, identificação de erros e nomes/papéis dos controles, com os números dos critérios. | Adotado |
| 17 | 31 | Explicar como os critérios foram selecionados. | O recorte foi ligado às funções observadas no assistente e nos controles da IDE; a seção de verificação delimita o que foi de fato examinado. | Adotado |
| 18 | 31 | Esclarecer os exemplos de atributos ARIA. | O texto agora contextualiza os atributos na marcação HTML, distingue `id` dos atributos ARIA e mostra como `aria-labelledby="titulo"` referencia o título que pode ser anunciado como nome do diálogo. | Adotado |
| 19 | 32 | Esclarecer “que plataforma?”. | A referência genérica foi substituída por “A IDE desenvolvida”. | Adotado |
| 20 | 32 | Questiona a utilidade da seção “Softwares Educativos”. | A seção foi retirada do referencial; a contextualização necessária ficou nos trabalhos relacionados. | Adotado |
| 21 | 34 | Imagem de divulgação do Portugol Studio não acrescenta ao texto. | A figura foi removida. | Adotado |
| 22 | 34 | A captura do Portugol Webstudio está pequena. | A figura foi ampliada até a largura disponível. A resolução do conteúdo interno da captura ainda deve ser conferida visualmente antes da entrega. | Parcial |
| 23 | 41 | “Solução Proposta” estava fora da ordem esperada. | Os capítulos foram reorganizados em metodologia, solução proposta, testes e considerações finais. | Adotado |
| 24 | 45 | Seguir disposição semelhante à do texto complementar. | A sequência de capítulos foi reorganizada, mantendo o foco na contribuição de Igor. | Adotado |
| 25 | 45 | “??? como assim???” sobre indicar resultados ao fim de cada etapa. | A frase ambígua foi removida; cada etapa agora aponta para o conteúdo pertinente no texto. | Adotado |
| 26 | 45 | “Que levantamento?” | A metodologia especifica o questionário com professores e ex-alunos e o que ele avaliou. | Adotado |
| 27 | 45 | Rever indicação dos capítulos depois da reorganização. | As remissões de metodologia, modelagem, implementação e testes foram atualizadas para a estrutura atual. | Adotado |
| 28 | 47 | “Artefato” descreve pouco o produto desenvolvido. | A metodologia explicita IDE, assistente, integração e fluxos de turmas e exercícios. | Adotado |
| 29 | 47 | A seta da Etapa 5 deveria contemplar ajustes na modelagem inicial. | A seta volta à Etapa 2; o texto explica a revisão dos requisitos e modelos antes de nova implementação e testes. Correções restritas ao código retomam a Etapa 3. | Adotado |
| 30 | 50 | Distinguir verificação de validação e enfocar a parte de Igor. | A Etapa 4 separa verificação técnica dos fluxos da IDE e avaliação de experiência de uso por questionário; os testes do serviço são apenas contexto. | Adotado |
| 31 | 50 | Considerar comentários da Seção 3.2.4 de Victor. | Foram identificadas as anotações sobre perfil dos respondentes, exclusão dos menores, consentimento e CEP. A metodologia informa o que o formulário permite comprovar e não afirma ausência de coleta de IP. Ver Seção 2. | Adotado com ressalva documental |
| 32 | 53 | Título do capítulo deve ser “Solução Proposta”. | O título foi alterado. | Adotado |
| 33 | 53 | Apresentar requisitos depois do diagrama de casos de uso. | A seção de escopo e requisitos passou a vir depois do diagrama e da explicação dos atores. | Adotado |
| 34 | 53 | Retirar mistura entre atores e papéis do banco de dados. | A explicação técnica dos papéis foi retirada da apresentação dos atores e mantida na seção do modelo de dados. | Adotado |
| 35 | 54 | Mostrar a imagem da organização da plataforma. | Foi incluído um diagrama de implantação que localiza navegador, aplicação, serviço e banco, com os fluxos entre eles. | Adotado |
| 36 | 56 | A figura anterior não era um diagrama de arquitetura adequado. | Foi substituída por um diagrama de implantação, e a legenda identifica esse tipo de diagrama. | Adotado |
| 37 | 57 | Diagrama de dados deve caber na página e mostrar tipos dos campos. | O diagrama foi ajustado à largura da página e indica os tipos dos campos que exibe. Outros atributos foram resumidos e remetidos ao dicionário do trabalho complementar; portanto, **não** há tipos de todos os campos na figura de Igor. | Parcial |
| 38 | 57 | Acrescentar frase introdutória ao modelo de dados. | Foi acrescentado, antes da descrição do PostgreSQL, um parágrafo que explica por que contas, turmas, linguagens salvas e submissões precisam ser conservadas e qual é o papel do modelo de dados. A primeira revisão não havia atendido a esse pedido; esta correção foi feita após o autor apontar a omissão. | Adotado |
| 39 | 60 | Rever a abertura do desenvolvimento após reorganizar capítulos. | Foi incluído um parágrafo antes da Seção 5.1 para apresentar as duas partes atuais do capítulo, modelagem e implementação da IDE, e remeter os testes ao Capítulo 6. A abertura da seção de implementação também foi adaptada à nova estrutura. | Adotado |
| 40 | 60 | Concentrar o capítulo de desenvolvimento na parte de Igor e encurtá-lo. | A discussão do núcleo foi reduzida e a organização foi ajustada em torno de assistente, editor, terminal, exercícios e interface. Ainda há trechos longos e figuras de código; uma redução adicional permanece possível. | Parcial |
| 41 | 78 | Ampliar figura da correção da submissão até as margens. | A largura da figura foi ampliada para a largura útil do texto, preservando a proporção. | Adotado |
| 42 | 105 | Testes devem tratar da parte de Igor e retirar a questão dos testes com menores. | O capítulo de testes concentra-se na IDE, em seus fluxos de integração, na verificação da interface e nas respostas do grupo adulto. A frase residual sobre a turma de menores foi retirada desse capítulo após nova conferência; sua exclusão e a razão ética permanecem registradas na metodologia e nas limitações. Os testes específicos do núcleo foram remetidos ao trabalho complementar. | Adotado |

## 2. Anotações do PDF de Victor aplicáveis às duas remissões

O PDF **TCCII_VICTOR+GC20261204.pdf** contém 91 anotações. O PDF de Igor remete expressamente à introdução de Victor e à antiga Seção 3.2.4 de sua metodologia. As anotações abaixo são as que dizem respeito a essas remissões; as demais tratam do texto, figuras, código, testes ou apêndices próprios de Victor e **não são correções assumidas para o texto de Igor**.

| Página em Victor | Observação relevante | Situação no texto de Igor |
|---:|---|---|
| 14 | A introdução não deve ser dominada por trabalhos futuros. | A introdução apresenta o produto realizado; a hipótese pedagógica anterior não é a pergunta principal. |
| 15 | Verificar se a pergunta é respondida e se deve ser alterada. | A pergunta atual é de viabilidade técnica e recebe resposta positiva nas considerações finais. |
| 15–16 | Esclarecer a composição da plataforma e deixar a discussão de aprendizagem futura fora da justificativa central. | A introdução define núcleo, IDE e limites da configuração; ganhos de aprendizagem não são alegados como resultado. |
| 17 | Não propor um protocolo para uma avaliação pedagógica que não foi realizada. | O objetivo específico passou a ser a avaliação da experiência de uso efetivamente aplicada, com SUS, UEQ-S e itens próprios. |
| 17 | Identificar a turma mencionada ou retirar sua análise. | A turma de menores foi retirada da análise; a metodologia explica a exclusão. |
| 46 | Esclarecer qual levantamento foi realizado. | A metodologia o identifica como questionário de experiência de uso com oito participantes adultos. |
| 47 e 51 | O ciclo deve voltar à modelagem quando necessário. | A seta retorna à Etapa 2, com explicação dos ajustes de requisitos e modelos. |
| 50 | Desenvolvedores, sozinhos, não representam todos os usuários; esclarecer os perfis e sua sobreposição. | São identificados três professores e cinco ex-alunos de programação que trabalham com desenvolvimento; um destes também lecionou programação. Os grupos de atuação não são somados como categorias exclusivas. |
| 50 | Remover a avaliação com menores. | Os dados dessa sessão foram excluídos dos resultados. |
| 50–51 | Esclarecer a situação perante o CEP, anonimato e consentimento. | O texto informa que não houve submissão ao CEP, que o formulário não solicitava nome/e-mail, que as respostas foram analisadas em conjunto e que o TCLE não registrava aceite individual. Não se afirma que IPs não foram registrados: a configuração de metadados do formulário não foi documentada. |

## 3. Outras observações trazidas na conversa

| Observação | O que foi feito | Situação |
|---|---|---|
| Faltavam referências à descrição das fases do compilador, tabela de símbolos e tratamento de erros. | O referencial foi condensado e passou a citar Aho, Price e Cooper nos conceitos pertinentes. | Adotado |
| A afirmação de que o Lex gera um analisador a partir de expressões regulares precisava de referência. | A frase foi precisada: o Lex recebe expressões regulares e ações e gera um programa analisador. Foi citada a publicação original de Lesk e Schmidt (1975). | Adotado |
| “Lex fixaria o vocabulário”: seria possível executar o gerador para cada configuração? A personalização alteraria apenas o léxico? | A afirmação absoluta foi retirada. O texto reconhece que é possível gerar outro scanner ou consultar mapeamentos em execução. Distingue aliases léxicos das variantes sintáticas de blocos, terminadores, tipagem e arranjos efetivamente implementadas. | Adotado |
| “A personalização da linguagem complementa essas atividades” estava solta. | A frase isolada foi retirada/reintegrada à explicação do fluxo da IDE. | Adotado |
| Identificar a disciplina associada à ferramenta Laila. | O texto agora cita a disciplina de Compiladores do IFCE, Campus Aracati. | Adotado |
| “Público” não é recurso da Tabela 3.2. | A linha foi retirada da tabela; a diferença de público é discutida em prosa depois dela. | Adotado |
| Tirar “Dinâmica” do título da Seção 7.2. | O título visível passou a ser “Customização de Tokens e Sintaxe”. | Adotado |
| Explicar se a linguagem é fortemente tipada. | O texto distingue o modo que exige declarações do modo sem declarações, descreve coerções, avisos e erros e conclui que não cabe chamá-la de fortemente tipada no sentido de proibir conversões implícitas. | Adotado |
| Referenciar o parágrafo de acessibilidade de Radix, WizardStepper, WAI-ARIA e WCAG. | Foram acrescentadas referências à documentação do Radix e às especificações WAI-ARIA/WCAG. | Adotado |
| Definir “pragmática” e “hedônica” antes das médias do UEQ-S. | As duas dimensões foram explicadas na apresentação do instrumento, antes dos resultados. | Adotado |
| Códigos de revisão da Tabela C.2 ultrapassavam a coluna. | A tabela usa os sete primeiros caracteres de cada revisão Git e explica esse padrão. | Adotado |
| Número e título da figura acima da imagem; fonte abaixo. | As figuras revistas usam `\caption` antes de `\includegraphics`/diagrama e `\legend` depois. A legibilidade das imagens deve ser conferida no PDF final. | Adotado quanto à estrutura; conferência visual pendente |
| Resumo: esclarecer o que é configurado e indicar o achado bibliográfico. | O resumo enumera elementos configuráveis e menciona estudos sobre dificuldade com convenções sintáticas e efeito da sintaxe no desempenho. | Adotado |
| Hipótese parecia opinião e a pergunta pedagógica não era respondida pelo estudo. | Pergunta e hipótese foram reformuladas para a viabilidade de desenvolver e integrar a IDE. A conclusão responde positivamente; aprendizagem é pesquisa futura. | Adotado |
| Definir “esquemas cognitivos”. | A discussão de carga cognitiva que exigia a definição foi retirada do foco do texto. Não se introduziu uma definição sem uso na argumentação atual. | Não aplicável ao texto atual |
| Objetivos específicos: primeiro e quarto pareciam atividades; esclarecer acessibilidade e avaliação. | Os objetivos atuais descrevem a entrega da IDE, sua integração, a verificação dos fluxos e a avaliação de uso realizada. O recorte de acessibilidade é explicitado; não há objetivo de medir aprendizagem futura. | Adotado |
| Quorum: explicar “verificação empírica”. | O texto descreve avaliações de palavras/símbolos e experimentos com iniciantes, suas condições e limites. | Adotado |
| Perfil dos oito participantes: categorias se sobrepõem. | A metodologia explicita três professores, cinco profissionais/ex-alunos e quatro com experiência docente, incluindo as interseções. | Adotado |
| Tabela 8.1: distinguir tema e largura da área de visualização. | Cabeçalhos foram expressos como tema claro/escuro e larguras em pixels, sem usar “1440p”. | Adotado |
| Competência pedagógica dos participantes e alcance dos resultados. | Os resultados distinguem opinião de desempenho; a formação pedagógica específica não foi medida. | Adotado |
| Comparação experimental com outras plataformas. | Não foi realizada com os mesmos participantes; consta como proposta de estudo futuro com tarefas equivalentes. | Futuro |
| A/B, aplicação no início do semestre e acompanhamento longitudinal. | A/B é definida como vocabulário padrão/personalizado no desenho de pesquisa futura, que propõe recrutamento no início da disciplina e acompanhamento mais longo. | Futuro |
| Origem dos feedbacks e alterações resultantes. | O texto distingue resultados dos testes, respostas dos participantes e correções implementadas; sugestões não atendidas constam nas limitações e trabalhos futuros. | Adotado no texto; nem toda sugestão foi implementada |
| Resultado do único estudante sem experiência prévia. | Não foi usado para inferir aprendizagem, pois a sessão com menores foi excluída da análise. | Não aplicável ao resultado atual |
| Verificar páginas 71 e 96 e anotação do slide 15. | Esses apontamentos não trazem, no material disponível, uma instrução textual precisa que permita vincular com segurança a uma alteração específica. | Pendente de identificação |
| Retirar “Dinâmico” do PDF, sem alterar o texto de Victor. | O PDF atual foi conferido por extração de texto: nenhuma ocorrência de “dinâmico”. A pasta de Victor não foi editada. | Adotado |
| Gerar o PDF apesar do aviso do MiKTeX. | `latexmk -pdf` gerou `TCC_Template.pdf`. O aviso de atualização do MiKTeX não impediu a compilação. | Adotado |

## 4. O que ainda convém dizer à banca com precisão

1. **Pergunta principal respondida:** foi possível desenvolver e integrar a IDE ao interpretador configurável; os testes documentados verificam os fluxos que foram executados. O questionário descreve a experiência de uso dos participantes.
2. **Efeito pedagógico não demonstrado:** não houve medida de aprendizagem ou comparação controlada com estudantes. A investigação desse efeito e a comparação experimental com outras plataformas são trabalhos futuros.
3. **Avaliação ética:** a pesquisa não foi submetida ao CEP; o TCLE não registrou o aceite individual; a sessão com menores não integra os resultados. A configuração de coleta de IP do formulário não foi documentada.
4. **Correções parciais:** legibilidade da captura do Webstudio; figura do esquema de dados, que mostra tipos apenas dos campos exibidos; possível redução adicional do capítulo de desenvolvimento; conferência visual de todas as figuras.
5. **Estado técnico do documento:** o PDF compila e não contém “dinâmico”; o log ainda registra um aviso de `Overfull \vbox` de 36 pt em uma página do desenvolvimento. Isso não impede a geração, mas requer inspeção visual antes da entrega.
