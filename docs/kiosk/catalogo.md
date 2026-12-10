# Catálogo

Fonte: `../requirements.md`, RF-01, RF-02, RF-04 a RF-09 e RF-46. Técnicas: partições de equivalência e ordenação com empate. Valores monetários dos exemplos estão em USD; não fixam a posição do símbolo na interface.

```gherkin
Funcionalidade: Conhecer e escolher um rover

  Cenário: Apresentar o início do atendimento
    Dado que o cliente inicia um atendimento no totem
    Quando a tela inicial é apresentada
    Então deve ver a identidade "Rover Ride", uma imagem de destaque e o slogan "A Lua é grande demais para ir a pé."
    E deve poder escolher "Quero alugar um Rover" sem fazer login

  Cenário: Ordenar toda a frota em uma lista única
    Dado que a frota cadastrada contém somente os seguintes rovers
      | código  | modelo | diária | situação     |
      | RVR-003 | Vega   | 150.00 | disponível   |
      | RVR-002 | Halo   | 100.00 | indisponível |
      | RVR-001 | Orion  | 100.00 | disponível   |
    Quando o cliente escolhe "Quero alugar um Rover"
    Então deve ver os três rovers na ordem "RVR-001, RVR-002, RVR-003"
    E deve ver uma lista sem divisão por categorias

  Cenário: Apresentar e permitir escolher um rover disponível
    Dado que o rover "RVR-001" está disponível com os seguintes dados
      | modelo | lugares | autonomia em km | diária |
      | Orion  | 2       | 180             | 100.00 |
    Quando o cliente consulta o catálogo
    Então deve ver a foto ou ilustração, o modelo "Orion", 2 lugares e 180 km de autonomia
    E deve ver a diária de USD 100.00
    Quando escolhe esse rover
    Então deve poder definir suas diárias

  Cenário: Manter o rover ocupado visível sem permitir a escolha
    Dado que o rover "RVR-002" possui uma reserva confirmada
    Quando o cliente consulta o catálogo
    Então deve ver sua foto ou ilustração, modelo, lugares e autonomia
    E deve vê-lo identificado como "Indisponível"
    E não deve ver seu preço nem poder selecioná-lo

  Cenário: Informar catálogo vazio
    Dado que não há rovers cadastrados
    Quando o cliente inicia a locação
    Então deve ser informado de que não há rovers no catálogo

  Cenário: Apresentar um catálogo totalmente ocupado
    Dado que todos os rovers cadastrados possuem reservas confirmadas
    Quando o cliente consulta o catálogo
    Então deve ver todos os rovers como "Indisponível"
    E nenhum deles deve apresentar preço ou permitir seleção

  Cenário: Oferecer uma experiência de totem em português brasileiro
    Dado que o cliente utiliza o Kiosk
    Quando percorre as funcionalidades de locação e consulta
    Então os textos de atendimento devem estar em português brasileiro
    E a experiência deve usar layout vertical adequado à interação por toque
```

Revisão: a ordenação inclui o rover indisponível mesmo sem preço visível. RF-46 requer avaliação visual na Etapa 2; dimensões mínimas e critérios mensuráveis de toque estão pendentes em L-08.
