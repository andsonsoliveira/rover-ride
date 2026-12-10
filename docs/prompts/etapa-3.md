# Prompt e contexto — Etapa 3

## Instrução transversal do usuário

> Em todas as etapas do Rover Ride, escreva o código sem comentários. Use nomes claros e mantenha a documentação, os prompts e as skills exigidos pelo desafio.

## Solicitação do usuário

> Execute a Etapa 3 a partir do commit f751036, seguindo a cobertura oficial acima. Leia requirements.md, schemas.md e os cenários de docs/kiosk/. Inspecione o Kiosk para identificar os locators reais e implemente os testes obrigatórios @N01 a @N12. Use Page Objects, fixture { app }, Kysely, Faker e um helper de data de nascimento. Mantenha o código sem comentários e descreva a arquitetura em docs/arquitetura.md.
>
> Cada teste deve rodar sozinho e em qualquer ordem. Crie e limpe apenas a massa do próprio teste, inclusive em caso de falha. Gere uma reserva nova para os testes de recibo e consulta. O código LR-FHVX3Z pertence à evidência histórica da Etapa 2.
>
> Valide a descoberta com npx playwright test --list, confira se cada tag seleciona os testes correspondentes e execute a suíte completa contra o Kiosk local. Investigue falhas e registre qualquer divergência real do produto. Versione o prompt e as skills efetivamente usadas. Após validar as entregas, faça um único commit com a mensagem Etapa 3: automatiza a cobertura do Kiosk com Playwright.

## Skills usadas

Nenhuma skill foi usada. Ferramentas efetivamente usadas: Playwright MCP para inspecionar o Kiosk e Playwright Test para descoberta e automação. Essa distinção também está registrada em `docs/skills/etapa-3.md`.

## Matriz oficial recebida na revisão

- `@N01`: RF-04 e RF-05 — dez rovers em ordem crescente de diária.
- `@N02`: RF-08 — rover ocupado visível como indisponível, sem preço nem seleção.
- `@N03`: RF-11 a RF-13 — uma diária inicial e totais de 1, 2 e 3 diárias.
- `@N04`: RF-24 a RF-28 — recibo completo, passaporte em maiúsculas e dados privados ocultos.
- `@N05`: regra 4.1 — reserva confirmada torna o rover indisponível.
- `@N06`: RF-20 — aniversário de 18 anos hoje/amanhã.
- `@N07`: RF-17, RF-19 e regra 4.2 — limites dos dados e retenção após erro.
- `@N08`: RF-21 e RF-23 — recusa por passaporte ocupado e retenção.
- `@N09`: RF-21 e regra 4.1 — rover ocupado por outra reserva durante o preenchimento.
- `@N10`: RF-32, RF-34 e RF-36 — busca por código/passaporte com normalização.
- `@N11`: RF-35 e RF-37 — reserva cancelada e correspondência parcial não encontradas.
- `@N12`: RF-33 — consulta exige campo preenchido.
