# Diárias

Fonte: `../requirements.md`, RF-10 a RF-15 e seção 4. Técnicas: valores-limite, partições válidas/inválidas e exemplos de cálculo monetário.

```gherkin
Funcionalidade: Definir a duração e conhecer o preço da locação

  Cenário: Conhecer o rover selecionado
    Dado que o rover "RVR-001" está disponível
    Quando o cliente escolhe esse rover
    Então deve ver sua foto, modelo, descrição, lugares, autonomia, tipo de cabine e velocidade máxima

  Esquema do Cenário: Iniciar com uma diária quando não há escolha válida
    Dado que o cliente escolheu um rover disponível
    E a quantidade previamente definida é <quantidade>
    Quando consulta as opções de diárias
    Então a escolha inicial deve ser 1 diária

    Exemplos:
      | quantidade |
      | ausente    |
      | 0          |
      | 4          |
      | 1,5        |

  Cenário: Apresentar os totais das três opções
    Dado que o cliente escolheu um rover disponível com diária de USD 99.95
    Quando consulta as opções de duração
    Então deve ver as seguintes opções e seus totais
      | diárias | total em USD |
      | 1       | 99.95        |
      | 2       | 199.90       |
      | 3       | 299.85       |
    E não deve haver opção de locação por outra quantidade de diárias

  Esquema do Cenário: Atualizar o resumo financeiro
    Dado que o cliente escolheu um rover disponível com diária de USD 99.95
    Quando escolhe <diárias> diárias
    Então o resumo deve apresentar <diárias> diárias e o total de USD <total>

    Exemplos:
      | diárias | total  |
      | 1       | 99.95  |
      | 2       | 199.90 |
      | 3       | 299.85 |

  Cenário: Rever a duração antes de continuar
    Dado que o cliente escolheu 3 diárias de USD 99.95
    Quando altera a duração para 1 diária
    Então o resumo deve apresentar 1 diária e o total de USD 99.95

  Cenário: Voltar ao catálogo
    Dado que o cliente está escolhendo a duração da locação
    Quando decide voltar ao catálogo
    Então deve poder consultar a frota novamente

  Cenário: Continuar para a identificação
    Dado que o cliente escolheu 2 diárias para um rover disponível
    Quando decide continuar a locação
    Então deve poder informar seus dados
    E deve ver o resumo correspondente ao rover e às 2 diárias escolhidos

  Esquema do Cenário: Informar que o rover não pode ser alugado
    Dado que o rover pretendido <condição>
    Quando o cliente consulta suas diárias
    Então deve ser informado de que o rover <mensagem>
    E deve poder retornar ao catálogo ou ao início

    Exemplos:
      | condição                  | mensagem                  |
      | não existe                | não existe                |
      | deixou de estar disponível| não está mais disponível  |
```

Revisão: 0 e 4 são os vizinhos externos de 1–3; 1,5 representa quantidade não inteira. RF-12 define a escolha inicial, enquanto a recusa de confirmação com quantidade inválida está em `dados-e-confirmacao.md`. A forma de produzir uma escolha inicial inválida será definida na Etapa 2, sem prescrever manipulação técnica nestes cenários.
