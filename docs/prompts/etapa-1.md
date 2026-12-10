# Prompts e contexto — Etapa 1

## Instrução transversal do usuário

> Em todas as etapas do Rover Ride, escreva o código sem comentários. Use nomes claros e mantenha a documentação, os prompts e as skills exigidos pelo desafio.

## Solicitação do usuário

## Etapa 1 — Design de testes em Gherkin

O professor indica como referência o **Módulo 3, “Design de Testes & Context Engineering”**. As instruções abaixo resumem o enunciado oficial e já servem para passar ao Codex no terminal.

1. Use o `requirements.md` do Rover Ride como fonte de verdade. Com apoio de IA, transforme os requisitos em **especificações por exemplos**, escritas em Gherkin declarativo.
2. Em `docs/kiosk/`, crie **um arquivo `.md` por funcionalidade**. O professor lista seis: **catálogo**, **diárias**, **dados e confirmação**, **recibo**, **consulta** e **inatividade**.
3. Escreva os cenários em **Dado, Quando e Então**, descrevendo a condição inicial, a ação do cliente e o resultado observável. Aplique **valores-limite e tabelas de decisão** onde as regras pedirem, especialmente para idade, tamanho dos campos e quantidade de diárias.
4. Registre as lacunas e pendências em `docs/kiosk/README.md`, seguindo o exemplo de `docs/storefront/README.md` do Lunar Pass. Quando o requisito deixar uma dúvida, documente a pergunta sem transformá-la em comportamento esperado.
5. Revise os cenários gerados. O professor atribui **20 pontos** ao design de testes e avalia a escrita declarativa, a escolha das técnicas e o registro das lacunas.

Como regra geral do desafio, os **prompts e as skills usados** também devem ficar versionados no repositório. A execução dos cenários no navegador pertence à **Etapa 2**.

Partindo do commit `33c123d`, valide os seis arquivos de funcionalidades e o README de lacunas contra o `requirements.md`. Depois da revisão, faça **um único commit** para esta etapa. Mensagem sugerida: `Etapa 1: especifica os comportamentos do Kiosk em Gherkin`.

## Contexto efetivamente consultado

- `docs/requirements.md`: fonte de verdade integral, RF-01–RF-46 e seção 4.
- `README.md`, estado e histórico Git: convenções, base da etapa e mudanças prévias autorizadas.
- O README do Lunar Pass não estava disponível; registrado como P-01.

## Critérios de revisão aplicados na mesma conversa

Conferir cada regra contra a fonte; manter seis funcionalidades; explicitar limites e combinações de decisão; exigir condição, ação e resultado; separar dúvidas de expectativas; evitar detalhes técnicos no Gherkin; documentar a origem da contribuição de IA; não executar o navegador; preservar um commit por etapa.

Este registro contém o pedido recebido e os critérios de revisão adotados. Não houve envio de prompts a outra IA ou delegação a agentes nesta etapa.
