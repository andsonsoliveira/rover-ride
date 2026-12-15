# Inatividade e continuidade

Fonte: `../requirements.md`, RF-39 a RF-46. Técnicas: valores-limite temporais, transições de estado e partições por etapa do atendimento. A contagem de 15 segundos começa quando o aviso aparece aos 75 segundos sem interação, totalizando 90 segundos para o retorno automático.

```gherkin
Funcionalidade: Retomar ou encerrar o atendimento no totem

  Esquema do Cenário: Indicar o progresso da reserva
    Dado que o cliente está na etapa <etapa>
    Quando consulta seu progresso
    Então deve ver as etapas "Rover", "Diárias", "Seus dados" e "Recibo"
    E <etapa> deve ser indicada como a etapa atual

    Exemplos:
      | etapa      |
      | Rover      |
      | Diárias    |
      | Seus dados |
      | Recibo     |

  Esquema do Cenário: Permitir recomeçar durante a navegação
    Dado que o cliente está em <local>
    Quando escolhe "Recomeçar"
    Então deve retornar ao início do atendimento

    Exemplos:
      | local                       |
      | catálogo                    |
      | escolha de diárias          |
      | identificação               |
      | formulário de consulta      |
      | consulta sem correspondência|

  @B1
  Esquema do Cenário: Avisar após 75 segundos sem interação
    Dado que o cliente está preenchendo seus dados
    Quando transcorrerem <segundos> segundos sem interação
    Então <resultado>

    Exemplos:
      | segundos | resultado                                                     |
      | 74       | o aviso de inatividade ainda não deve estar visível             |
      | 75       | deve ver "Ainda está aí?" e a contagem inicial de 15 segundos    |
      | 76       | deve ver "Ainda está aí?" e a contagem em andamento             |

  Esquema do Cenário: Aplicar a inatividade às telas de navegação
    Dado que o cliente está em <local>
    Quando completa 75 segundos sem interação
    Então deve ver "Ainda está aí?" e uma contagem de 15 segundos

    Exemplos:
      | local                       |
      | catálogo                    |
      | escolha de diárias          |
      | identificação               |
      | formulário de consulta      |
      | consulta sem correspondência|

  Cenário: Considerar a interação recente durante o preenchimento
    Dado que o cliente ficou 74 segundos sem interação na identificação
    Quando informa seu nome completo
    E transcorre mais 1 segundo sem interação
    Então deve continuar preenchendo seus dados sem o aviso de inatividade

  @B1
  Esquema do Cenário: Encerrar quando terminar a contagem do aviso
    Dado que o aviso "Ainda está aí?" acaba de iniciar a contagem de 15 segundos
    E o cliente não respondeu ao aviso
    Quando transcorrerem <segundos> segundos desde o início da contagem
    Então deve estar <estado>

    Exemplos:
      | segundos | estado                        |
      | 14       | no aviso com tempo para retomar|
      | 15       | na tela inicial               |
      | 16       | na tela inicial               |

  Cenário: Retomar antes de terminar a contagem
    Dado que o cliente informou nome, e-mail, passaporte e nascimento sem confirmar a reserva
    E o aviso de inatividade está visível há 14 segundos
    Quando escolhe retomar o atendimento
    Então deve continuar de onde parou com os dados preenchidos preservados

  Cenário: Recomeçar imediatamente pelo aviso
    Dado que o aviso de inatividade está visível e a contagem não terminou
    Quando o cliente escolhe recomeçar
    Então deve retornar imediatamente à tela inicial

  Cenário: Descartar os dados não confirmados por ausência de resposta
    Dado que o cliente informou seus dados sem confirmar a reserva
    E não respondeu durante os 15 segundos do aviso de inatividade
    Quando inicia uma nova locação após o retorno automático ao início
    Então seus dados anteriores não devem estar preenchidos

  Cenário: Não interromper a tela inicial por inatividade
    Dado que o Kiosk está na tela inicial
    Quando permanece sem interação por 90 segundos
    Então deve continuar na tela inicial sem apresentar "Ainda está aí?"

  Cenário: Usar a contagem própria do recibo
    Dado que o cliente está visualizando um recibo
    Quando se completam 60 segundos de exibição
    Então deve retornar ao início sem passar pelo aviso "Ainda está aí?"

  Esquema do Cenário: Oferecer recuperação quando há erro impeditivo
    Dado que um erro impede a continuidade em <atividade>
    Quando o cliente recebe o resultado da tentativa
    Então deve receber uma explicação do problema
    E deve poder tentar novamente ou voltar ao início

    Exemplos:
      | atividade               |
      | carregamento do catálogo|
      | consulta de reserva     |
      | confirmação de reserva  |
```

Revisão: 74/75/76 e 14/15/16 cercam os limites sem depender de pausas reais ou implementação do relógio. Empate entre a ação de retomar e o fim da contagem, eventos considerados interação e preservação de dados no recomeço manual permanecem em L-07 e L-09. Os cenários de erro não fixam textos que RF-45 não fornece.
