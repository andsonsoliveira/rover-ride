# Dados e confirmação

Fonte: `../requirements.md`, RF-16 a RF-24 e seções 4.1–4.2. Técnicas: valores-limite, partições de equivalência, tabela de decisão e concorrência. Nos exemplos de campos, todos os demais dados são válidos, o rover está disponível e o passaporte não possui reserva confirmada. Datas usam DD/MM/AAAA.

Para tamanhos de campos, “texto com N caracteres” significa um valor sintético de exatamente N letras ASCII, sem espaços nas extremidades; passaportes usam letras maiúsculas. Essa convenção isola o limite de comprimento das dúvidas sobre espaços e Unicode (L-03). Não impõe uma regra de quantidade de palavras ao nome.

## Decisão de confirmação

Cada linha é um caso coberto pelo esquema de cenário abaixo. “Dados válidos” inclui idade, preenchimento e formatos; diárias são avaliadas separadamente.

| Regra | Dados válidos | Diárias válidas | Rover disponível | Passaporte livre | Resultado |
| --- | --- | --- | --- | --- | --- |
| D1 | sim | sim | sim | sim | confirmar |
| D2 | sim | sim | sim | não | recusar |
| D3 | sim | sim | não | sim | recusar |
| D4 | sim | sim | não | não | recusar |
| D5 | não | sim | sim | sim | recusar |
| D6 | sim | não | sim | sim | recusar |

D1–D4 cobrem as quatro combinações de exclusividade. D5–D6 isolam validações de entrada. Na tabela, dados válidos são Ana Silva, ana@example.com, AB12345 e nascimento em 10/12/2000, com reserva em 10/12/2026; dados inválidos substituem somente o e-mail por ana.example.com. Quantidade válida significa 2 diárias; inválida significa 4. Passaporte ocupado significa outra reserva confirmada para AB12345; livre significa ausência dessa reserva. Não se presume prioridade de mensagens quando há várias falhas (L-06).

```gherkin
Funcionalidade: Identificar o cliente e confirmar a reserva

  Cenário: Conferir os dados da locação antes de confirmar
    Dado que o cliente escolheu o rover "RVR-001" por 3 diárias de USD 99.95
    Quando chega à identificação
    Então deve ver o rover, 3 diárias, o valor unitário de USD 99.95 e o total de USD 299.85
    E deve ser solicitado a informar nome completo, e-mail, passaporte e data de nascimento

  Esquema do Cenário: Exigir cada dado obrigatório
    Dado que todos os dados do cliente são válidos, exceto <campo> que está vazio
    Quando o cliente solicita a confirmação
    Então a reserva não deve ser confirmada
    E <campo> deve ser indicado como incorreto
    E os demais dados preenchidos devem ser mantidos

    Exemplos:
      | campo              |
      | nome completo      |
      | e-mail             |
      | passaporte         |
      | data de nascimento |

  Esquema do Cenário: Validar os limites de comprimento
    Dado que o cliente informou <campo> com <tamanho> caracteres
    E os demais dados e condições permitem a locação
    Quando solicita a confirmação
    Então a reserva deve ser <resultado>

    Exemplos:
      | campo         | tamanho | resultado  |
      | nome completo | 2       | recusada   |
      | nome completo | 3       | confirmada |
      | nome completo | 4       | confirmada |
      | nome completo | 119     | confirmada |
      | nome completo | 120     | confirmada |
      | nome completo | 121     | recusada   |
      | passaporte    | 4       | recusada   |
      | passaporte    | 5       | confirmada |
      | passaporte    | 6       | confirmada |
      | passaporte    | 29      | confirmada |
      | passaporte    | 30      | confirmada |
      | passaporte    | 31      | recusada   |

  Esquema do Cenário: Validar o formato básico do e-mail
    Dado que o cliente informou o e-mail <email>
    E os demais dados e condições permitem a locação
    Quando solicita a confirmação
    Então a reserva deve ser <resultado>

    Exemplos:
      | email                 | resultado  |
      | ana@example.com       | confirmada |
      | ana.example.com       | recusada   |
      | @example.com          | recusada   |
      | ana@                  | recusada   |

  Cenário: Apresentar data e passaporte nos formatos esperados
    Dado que o cliente está informando seus dados
    Quando informa a data de nascimento 10/12/2000 e o passaporte "ab12345"
    Então deve ver a data no formato "10/12/2000"
    E deve ver o passaporte "AB12345"

  Esquema do Cenário: Validar a idade em torno do aniversário de 18 anos
    Dado que a data da reserva é 10/12/2026
    E o cliente nasceu em <nascimento>
    E os demais dados e condições permitem a locação
    Quando solicita a confirmação
    Então a reserva deve ser <resultado>

    Exemplos:
      | nascimento | resultado  |
      | 11/12/2008 | recusada   |
      | 10/12/2008 | confirmada |
      | 09/12/2008 | confirmada |
      | 10/12/2000 | confirmada |

  Esquema do Cenário: Recusar data inválida ou incompatível com a idade mínima
    Dado que a data da reserva é 10/12/2026
    E o cliente informou nascimento em <nascimento>
    E os demais dados e condições permitem a locação
    Quando solicita a confirmação
    Então a reserva não deve ser confirmada
    E a data de nascimento deve ser indicada como incorreta
    E os demais dados devem ser mantidos

    Exemplos:
      | nascimento |
      | 31/04/2000 |
      | 29/02/2001 |
      | 11/12/2026 |

  Cenário: Aceitar data válida de ano bissexto para cliente maior de idade
    Dado que a data da reserva é 10/12/2026
    E o cliente nasceu em 29/02/2000
    E os demais dados e condições permitem a locação
    Quando solicita a confirmação
    Então a reserva deve ser confirmada

  Esquema do Cenário: Recusar quantidade de diárias fora do domínio
    Dado que a locação apresentada para confirmação possui <diárias> diárias
    E os dados do cliente e as condições de disponibilidade são válidos
    Quando o cliente solicita a confirmação
    Então a reserva não deve ser confirmada

    Exemplos:
      | diárias |
      | 0       |
      | 4       |
      | 1,5     |

  Esquema do Cenário: Decidir a confirmação pelas condições da locação
    Dado que os dados do cliente são <dados>
    E a quantidade de diárias é <diárias>
    E o rover está <rover>
    E a situação do passaporte em relação a outra reserva confirmada é <passaporte>
    Quando o cliente solicita a confirmação
    Então a reserva deve ser <resultado>

    Exemplos:
      | dados     | diárias  | rover        | passaporte | resultado  |
      | válidos   | válida   | disponível   | livre      | confirmada |
      | válidos   | válida   | disponível   | ocupado    | recusada   |
      | válidos   | válida   | indisponível | livre      | recusada   |
      | válidos   | válida   | indisponível | ocupado    | recusada   |
      | inválidos | válida   | disponível   | livre      | recusada   |
      | válidos   | inválida | disponível   | livre      | recusada   |

  Cenário: Corrigir um campo sem perder os demais dados
    Dado que a confirmação foi recusada por e-mail inválido
    E nome, passaporte e nascimento são válidos
    Quando o cliente corrige o e-mail para "ana@example.com"
    Então os demais dados devem continuar preenchidos
    Quando solicita novamente a confirmação com todas as condições atendidas
    Então deve receber o recibo da reserva confirmada diretamente no totem

  Cenário: Explicar impedimento surgido após a escolha do rover
    Dado que o cliente escolheu um rover disponível e preencheu seus dados válidos
    E outro cliente confirmou uma reserva desse rover antes da sua confirmação
    Quando solicita a confirmação
    Então a reserva deve ser recusada com uma mensagem explicativa
    E seus dados preenchidos devem ser mantidos

  Cenário: Explicar impedimento por passaporte ocupado
    Dado que o cliente preencheu seus dados válidos para um rover disponível
    E seu passaporte possui outra reserva confirmada
    Quando solicita a confirmação
    Então a reserva deve ser recusada com uma mensagem explicativa
    E seus dados preenchidos devem ser mantidos

  Cenário: Evitar duplicidade durante o processamento
    Dado que a solicitação válida de confirmação do cliente está em processamento
    Quando o cliente tenta confirmar novamente antes do término
    Então deve ser produzida somente uma reserva
    E ao término deve ser apresentado um único recibo de confirmação

  Esquema do Cenário: Preservar a exclusividade entre solicitações concorrentes
    Dado que duas solicitações válidas disputam <recurso>
    Quando são processadas para confirmação
    Então somente uma deve ser confirmada
    E a outra deve ser recusada com uma explicação e os dados preenchidos preservados

    Exemplos:
      | recurso                                                 |
      | o mesmo rover, com passaportes distintos e livres        |
      | o mesmo passaporte livre, com rovers distintos disponíveis |

  Cenário: Permitir nova locação após cancelamento anterior
    Dado que um rover e um passaporte estão associados apenas a reservas canceladas
    E o cliente informou dados válidos e escolheu 1 diária para esse rover
    Quando solicita a confirmação com esse passaporte
    Então deve receber o recibo de uma nova reserva confirmada

  Cenário: Reservar sem agendar retirada ou devolução
    Dado que o cliente escolheu um rover disponível por 2 diárias
    Quando informa seus dados válidos para confirmar
    Então não deve ser solicitado a definir datas de retirada ou devolução

  Cenário: Voltar antes de confirmar
    Dado que o cliente está na identificação da locação
    Quando decide retornar à escolha de diárias
    Então deve poder rever a duração antes de confirmar a reserva
```

Revisão: cancelamentos são condições de preparação, não ações administrativas inventadas para o Kiosk. O aniversário comum é testado um dia antes, no dia e um dia depois; a regra do aniversário em 29/02 num ano não bissexto permanece em L-02. O cenário de concorrência não determina qual solicitação vence.
