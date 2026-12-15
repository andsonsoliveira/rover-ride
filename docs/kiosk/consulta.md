# Consulta

Fonte: `../requirements.md`, RF-03, RF-32 a RF-38 e seções 4.1–4.2. Técnicas: partições de equivalência, tabela de decisão e precedência de identificadores.

## Decisão de busca

| Entrada | Correspondência | Estado | Resultado |
| --- | --- | --- | --- |
| vazia | não se aplica | não se aplica | exigir preenchimento |
| passaporte completo ou código | exata após normalização | confirmed | apresentar recibo |
| passaporte completo ou código | exata após normalização | cancelled | não encontrada |
| parcial ou inexistente | nenhuma exata | qualquer | não encontrada |
| igual a código e passaporte | ambas confirmadas | confirmed | priorizar código |

A normalização garantida ignora caixa e espaços nas extremidades. Não se presume remoção de espaços internos. Termos vazios após normalização estão em L-04.

```gherkin
Funcionalidade: Consultar uma reserva confirmada

  Cenário: Acessar a consulta sem autenticação
    Dado que o cliente está na tela inicial
    Quando escolhe "Consultar minha reserva"
    Então deve poder pesquisar por passaporte ou código da reserva sem fazer login

  Cenário: Exigir um termo de busca
    Dado que o cliente não informou um termo de busca
    Quando solicita a consulta
    Então deve ser informado de que precisa preencher o campo antes de consultar

  Esquema do Cenário: Encontrar a reserva por correspondência exata normalizada
    Dado que existe uma reserva confirmada "LR-7D2X5Q" para o passaporte "AB12345"
    Quando o cliente consulta o termo <termo>
    Então deve receber o recibo da reserva "LR-7D2X5Q" com o título "Sua reserva"

    Exemplos:
      | termo           |
      | "AB12345"       |
      | "ab12345"       |
      | "  aB12345  "   |
      | "LR-7D2X5Q"     |
      | "lr-7d2x5q"     |
      | "  Lr-7d2X5q  " |

  Esquema do Cenário: Recusar correspondência parcial ou inexistente
    Dado que existe somente a reserva confirmada "LR-7D2X5Q" para o passaporte "AB12345"
    Quando o cliente consulta o termo <termo>
    Então deve ver "Nenhuma reserva encontrada"

    Exemplos:
      | termo        |
      | "AB123"      |
      | "LR-7D2"     |
      | "ZZ99999"    |
      | "AB 12345"   |
      | "AB123456"   |
      | "LR-7D2X5QX" |

  Esquema do Cenário: Não localizar reserva cancelada
    Dado que existe somente a reserva cancelada "LR-7D2X5Q" para o passaporte "AB12345"
    Quando o cliente consulta o termo <termo>
    Então deve ver "Nenhuma reserva encontrada"

    Exemplos:
      | termo       |
      | "AB12345"   |
      | "LR-7D2X5Q" |

  Cenário: Localizar a reserva confirmada entre reservas históricas
    Dado que o passaporte "AB12345" possui uma reserva cancelada "LR-7D2X5Q"
    E possui uma reserva confirmada "LR-8A3B6C"
    Quando o cliente consulta "AB12345"
    Então deve receber somente o recibo "LR-8A3B6C"

  @B3
  Cenário: Priorizar o código sobre o passaporte
    Dado que a reserva confirmada "LR-7D2X5Q" pertence ao passaporte "AB12345"
    E a reserva confirmada "LR-8A3B6C" pertence ao passaporte "LR-7D2X5Q"
    Quando o cliente consulta "lr-7d2x5q"
    Então deve receber somente o recibo "LR-7D2X5Q"

  Cenário: Manter o conteúdo do comprovante na consulta
    Dado que o cliente possui uma reserva confirmada
    Quando encontra essa reserva pela consulta
    Então deve ver o título "Sua reserva"
    E deve ver a data e hora originais, o código e a identificação do rover
    E deve ver as diárias, o preço unitário contratado e o total em USD com duas casas decimais
    E deve ver "Pagamento na retirada" e a orientação de apresentar o código na retirada
    E deve ver nome e passaporte sob "Piloto", sem e-mail nem data de nascimento
    E deve receber o mesmo recibo visual inspirado em ticket térmico

  Cenário: Consultar uma reserva antiga que continua confirmada
    Dado que uma reserva feita há 30 dias continua confirmada
    Quando o cliente consulta seu código
    Então deve encontrar essa reserva

  Esquema do Cenário: Fazer uma nova busca
    Dado que a consulta anterior <resultado>
    Quando o cliente decide realizar uma nova busca
    Então deve poder informar outro passaporte ou código

    Exemplos:
      | resultado                   |
      | encontrou uma reserva       |
      | não encontrou uma reserva   |

  Esquema do Cenário: Encerrar a consulta
    Dado que a consulta anterior <resultado>
    Quando o cliente conclui o atendimento
    Então deve retornar à tela inicial

    Exemplos:
      | resultado                   |
      | encontrou uma reserva       |
      | não encontrou uma reserva   |

  Cenário: Encerrar automaticamente o recibo consultado
    Dado que o recibo de uma reserva encontrada está sendo exibido
    Quando se completam 60 segundos de exibição sem encerramento voluntário
    Então deve retornar à tela inicial
    E a reserva deve continuar confirmada
```

Revisão: as aspas delimitam valores e espaços; não fazem parte do termo. A consulta não modifica a reserva. A combinação de código cancelado e passaporte com reserva confirmada permanece como pergunta L-05.
