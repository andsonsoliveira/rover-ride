# Recibo

Fonte: `../requirements.md`, RF-24 a RF-31, RF-40, RF-44 e seção 4.1. Técnicas: exemplos de conteúdo, privacidade, preservação do preço e valores-limite temporais.

```gherkin
Funcionalidade: Receber a confirmação e encerrar o atendimento

  Cenário: Receber o comprovante da locação
    Dado que em 10/12/2026 às 14:30 foi confirmada a seguinte reserva
      | código    | rover   | cliente   | passaporte | diárias | diária em USD | total em USD |
      | LR-7D2X5Q | RVR-001 | Ana Silva | AB12345    | 2       | 99.95         | 199.90       |
    Quando o recibo é apresentado no totem
    Então deve ver "Reserva confirmada!" em um recibo inspirado em ticket de impressora térmica
    E deve ver a data e hora da reserva, "LR-7D2X5Q" e a identificação do rover "RVR-001"
    E deve ver 2 diárias, o valor unitário de USD 99.95 e o total de USD 199.90
    E deve ver "Pagamento na retirada"
    E deve ver "Ana Silva" e "AB12345" sob o rótulo "Piloto"
    E deve ser orientado a apresentar o código na retirada
    E a confirmação não deve exigir pagamento pelo totem

  Cenário: Restringir os dados pessoais apresentados no recibo
    Dado que a reserva confirmada contém o e-mail "ana@example.com" e nascimento em 10/12/2000
    Quando o cliente recebe seu recibo
    Então o e-mail e a data de nascimento não devem ser exibidos

  Cenário: Preservar o preço contratado
    Dado que uma reserva foi confirmada por 2 diárias de USD 99.95
    E a diária atual do rover passou a ser USD 120.00
    Quando o recibo dessa reserva é apresentado
    Então deve mostrar a diária contratada de USD 99.95 e o total de USD 199.90

  Cenário: Concluir voluntariamente o atendimento
    Dado que o recibo está sendo exibido
    Quando o cliente conclui o atendimento
    Então deve retornar à tela inicial
    E sua reserva deve continuar confirmada

  @B2
  Esquema do Cenário: Aplicar o tempo próprio do recibo
    Dado que o recibo começou a ser exibido
    E o cliente não concluiu o atendimento
    Quando transcorrerem <segundos> segundos desde o início da exibição
    Então deve estar na <tela>

    Exemplos:
      | segundos | tela          |
      | 59       | tela de recibo|
      | 60       | tela inicial  |
      | 61       | tela inicial  |

  Cenário: Encerrar a exibição sem cancelar a reserva
    Dado que o recibo retornou automaticamente ao início após 60 segundos
    Quando o cliente consulta o código dessa reserva
    Então deve encontrar a reserva confirmada

  Cenário: Oferecer somente o encerramento próprio do recibo
    Dado que o cliente está visualizando um recibo
    Quando consulta as ações de atendimento
    Então não deve encontrar a opção "Recomeçar"
    E não deve receber o aviso "Ainda está aí?" durante essa exibição
```

Revisão: valores monetários têm duas casas decimais. O formato visual exato da data/hora e do ticket não foi inventado (L-01 e L-08). Encerrar a tela não expira nem cancela a reserva.
