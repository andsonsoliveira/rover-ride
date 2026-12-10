# Kiosk — design de testes da Etapa 1

## Escopo e fonte de verdade

Especificações por exemplos derivadas exclusivamente de [requirements.md](../requirements.md), incluindo as regras da seção 4. `schemas.md` e o comportamento do aplicativo não foram usados para criar regras adicionais. O único ator de negócio é o cliente; “Piloto” é um rótulo do recibo.

Base do trabalho: commit `33c123d`. As seis funcionalidades estão em arquivos Markdown com blocos Gherkin em português. Os exemplos são sintéticos e independentes: cada cenário recebe sua própria condição inicial. Não executar um cenário sobre o estado deixado por outro.

## Funcionalidades e rastreabilidade

| Arquivo | Requisitos | Regras adicionais da fonte | Técnicas |
| --- | --- | --- | --- |
| [Catálogo](catalogo.md) | RF-01, RF-02, RF-04–RF-09, RF-46 | disponibilidade por reserva confirmada | partições, ordenação com empate |
| [Diárias](diarias.md) | RF-10–RF-15 | 1–3 diárias, USD, cálculo do total | limites 0/1/2/3/4, quantidade fracionária, cálculo decimal |
| [Dados e confirmação](dados-e-confirmacao.md) | RF-16–RF-24 | obrigatoriedade, limites de campos, 18 anos, exclusividade, canceladas liberam recursos | limites internos/externos, tabela de decisão, concorrência |
| [Recibo](recibo.md) | RF-24–RF-31, RF-40, RF-44 | preço contratado, pagamento na retirada, ausência de expiração | conteúdo e privacidade, limites 59/60/61 segundos |
| [Consulta](consulta.md) | RF-03, RF-32–RF-38 | prioridade do código, normalização, histórico e ausência de expiração | partições, tabela de decisão, colisão de identificadores |
| [Inatividade](inatividade.md) | RF-39–RF-46 | continuidade e descarte de dados não confirmados | limites 74/75/76 e 14/15/16, transições, exceções |

RF-01–RF-46 estão representados. Requisitos transversais são compartilhados intencionalmente; por exemplo, RF-44 conecta o temporizador do recibo ao de inatividade. A rastreabilidade significa cobertura de design, não aprovação da aplicação.

## Lacunas e perguntas pendentes

Nenhuma pergunta abaixo autoriza implementar ou exigir uma resposta presumida. Os exemplos não ambíguos continuam utilizáveis; as variantes dependentes destas respostas ficam pendentes.

| ID | Referência | Pergunta a esclarecer | Impacto no design | Estado |
| --- | --- | --- | --- | --- |
| L-01 | RF-20, RF-26 | Qual fuso define a data da reserva e a idade? Qual formato/fuso deve aparecer na data e hora do recibo? | casos perto da meia-noite e formatação exata do recibo | aberta |
| L-02 | RF-20, seção 4.2 | Quando uma pessoa nascida em 29/02 completa 18 anos em ano não bissexto: 28/02 ou 01/03? | limite de idade nesse aniversário; a data 29/02 válida em outros anos já tem exemplo | aberta |
| L-03 | RF-17–RF-19, seção 4.2 | Espaços nas extremidades são removidos antes de validar nome e passaporte? Como contar caracteres Unicode? Há restrições de caracteres ou quantidade de palavras? | valores compostos só de espaços, acentos combinados, emojis e nomes sem sobrenome | aberta |
| L-04 | RF-33–RF-34 | Um termo composto somente por espaços deve gerar validação de preenchimento ou busca sem correspondência após normalização? | consulta de entrada em branco após normalizar | aberta |
| L-05 | RF-35, seção 4.2 | Se o termo corresponder a um código cancelado e ao passaporte de uma reserva confirmada, a busca retorna a confirmada pelo passaporte ou nenhuma reserva? | interação entre filtragem por estado e prioridade do código | aberta |
| L-06 | RF-19, RF-23 | Existe prioridade ou apresentação conjunta das mensagens quando vários campos ou condições impedem a confirmação? | resultado detalhado da linha D4 e múltiplos campos inválidos; a recusa já é especificada | aberta |
| L-07 | RF-41–RF-44 | Quais eventos contam como interação? Retomar reinicia os 75 segundos? O que prevalece se retomar coincide com o fim da contagem? Interações alteram os 60 segundos do recibo? | rolagem, movimento, foco, fronteira simultânea e reinício dos relógios | aberta |
| L-08 | RF-25, RF-46 | Quais critérios visuais, dimensões e tamanhos mínimos tornam o layout e o ticket aceitáveis para toque? | avaliação objetiva de apresentação na Etapa 2 | aberta |
| L-09 | RF-14, RF-40, RF-42–RF-43 | Quais dados devem ser preservados ao voltar etapas ou descartados ao recomeçar manualmente? | preservação além da correção de campos e do descarte automático, únicos comportamentos explícitos | aberta |
| L-10 | RF-19, seção 4.2 | Qual definição de formato de e-mail válido deve reger endereços com Unicode, subendereçamento, domínios especiais e limites de tamanho? | exemplos além das partições básicas sem ambiguidade | aberta |
| L-11 | RF-45, RF-22 | Como orientar o cliente quando a confirmação foi gravada, mas a resposta se perdeu? Como evitar duplicidade na tentativa posterior ao erro? | recuperação de falha após confirmação; RF-22 cobre somente processamento em andamento | aberta |
| L-12 | RF-12, seção 4.2 | Uma seleção válida anterior deve ser preservada ao retornar ou trocar de rover? | escolha inicial após navegação; o padrão de 1 diária sem opção válida já é explícito | aberta |

## Pendências de referência e execução

| ID | Pendência | Tratamento |
| --- | --- | --- |
| P-01 | O exemplo `docs/storefront/README.md` do Lunar Pass não foi fornecido nem encontrado nos diretórios locais consultados (`~/Projetos` e `~/Downloads`). | O conteúdo foi organizado por fonte, rastreabilidade, lacunas, impacto e estado. A comparação do formato exato com o exemplo permanece pendente de acesso ao material. |
| P-02 | Transformar os exemplos em testes executáveis na Etapa 2. | Definir dados sintéticos concretos para os comprimentos, preparação isolada de reservas, controle de tempo e modo de reproduzir concorrência. Não há execução de navegador nesta etapa. |
| P-03 | Responder às lacunas L-01–L-12 com o professor ou responsável pelo produto. | Atualizar os cenários apenas com uma decisão registrada; não usar o aplicativo como fonte de regra implícita. |

## Revisão realizada

- Condições, ações do cliente e resultados observáveis estão separados em Dado, Quando e Então; não há seletores, comandos de navegador, SQL ou detalhes de implementação nos blocos Gherkin.
- Regras de comprimento usam abaixo/no/acima dos limites mínimo e máximo. Idade usa um dia antes, no aniversário e um dia depois dos 18 anos, com data de referência explícita.
- As quatro combinações de rover/passaporte livre ou ocupado constam na decisão. Dados inválidos e diárias inválidas têm linhas próprias; não se exige uma prioridade de mensagens.
- Totais usam USD e duas casas decimais; o preço contratado não é substituído pelo preço atual.
- Reservas canceladas e confirmadas são condições de teste. Não foi criado fluxo de cancelamento, login ou administração no Kiosk.
- Os temporizadores de 60 segundos e de 75 + 15 segundos têm exemplos distintos; retorno à tela inicial não é cancelamento da reserva.
- Sem comentários no código ou nos blocos Gherkin. A documentação explicativa permanece fora dos blocos.
- Revisão documental e verificações estruturais locais realizadas. Cenários não executados no navegador; execução pertence à Etapa 2.

## Proveniência de IA

O pedido de design e as diretrizes de revisão estão em [prompts da Etapa 1](../prompts/etapa-1.md). O registro de skills está em [skills da Etapa 1](../skills/README.md). Nenhuma skill externa foi aplicada nesta etapa; esse fato está documentado sem atribuir o trabalho a uma skill inexistente.
