# Arquitetura da suíte Rover Ride

## Camadas

- `tests/kiosk.spec.ts` contém os cenários Playwright identificados por `@N01` a `@N12`.
- `tests/pages/` encapsula os locators observados no Kiosk em Page Objects. Os seletores priorizam `data-testid` fornecidos pela aplicação e nomes acessíveis.
- `tests/fixtures/app.fixture.ts` fornece `{ app }`, a conexão Kysely, um rover e dados de cliente Faker por teste.
- `tests/support/database.ts` define o modelo Kysely das tabelas `rovers` e `orders` e constrói a conexão PostgreSQL a partir de `DATABASE_URL`.
- `tests/support/birth-date.ts` gera datas de nascimento relativas à data atual, para validar idade sem datas fixas.

## Isolamento e limpeza

N01 e o teste de ambiente consultam o catálogo inicial. N12 usa somente a interface. Os casos que precisam de massa criam um ou dois rovers com Faker. N06, N07, N08 e B3 usam dois. Em N08, a segunda tentativa ocorre em outro rover próprio, para que uma confirmação indevida também seja limpa. A fixture remove as reservas por ID do rover criado e depois remove esse rover. Os dados históricos ficam fora desse filtro.

Para habilitar Kysely, criar `.env` local com `DATABASE_URL` PostgreSQL do projeto Supabase. O arquivo `.env` é ignorado pelo Git. Não usar a senha em argumentos de linha de comando, relatórios ou código. A suíte não usa service key no browser.

## Tags

Executar uma tag por vez com `npx playwright test --grep '@N01'`, substituindo pelo identificador desejado. Descobrir os testes sem executar com `npx playwright test --list --grep '@N01'`.

## Cobertura oficial por tag

| Tag | Fonte oficial | Preparação e ação | Asserções | Teste |
| --- | --- | --- | --- | --- |
| @N01 | RF-04, RF-05 | Consulta os dez registros do catálogo via Kysely e abre a frota. | Dez rovers na sequência ordenada por diária e código. | `tests/kiosk.spec.ts`: catálogo contém dez rovers em ordem crescente de diária |
| @N02 | RF-08 | Insere reserva confirmada para o rover isolado do teste. | Badge “Indisponível”, sem preço nem link e permanência no catálogo após clicar. | `tests/kiosk.spec.ts`: rover com reserva confirmada fica indisponível |
| @N03 | RF-11–RF-13 | Seleciona rover de teste sem diária previamente definida. | Rádio selecionado em cada etapa e valor de “Total” no rodapé correto para 1, 2 e 3 diárias. | `tests/kiosk.spec.ts`: inicia com uma diária e calcula o total |
| @N04 | RF-24–RF-28 | Cria reserva nova pela interface com passaporte minúsculo. | Código, data/hora, rover, cliente, passaporte em maiúsculas, diárias, valores, pagamento e privacidade. | `tests/kiosk.spec.ts`: confirma a locação e apresenta todos os dados permitidos |
| @N05 | Regra 4.1 | Confirma reserva no rover escolhido. | Recibo confirmado; ao voltar ao catálogo, o mesmo rover está indisponível. | `tests/kiosk.spec.ts`: rover reservado durante a confirmação |
| @N06 | RF-20 | Usa dois rovers e clientes únicos, um com aniversário hoje e outro amanhã. | Confirma o primeiro; recusa o segundo por idade e mantém seus dados. | `tests/kiosk.spec.ts`: permite quem completa dezoito anos hoje |
| @N07 | RF-17, RF-19, regra 4.2 | Informa comprimentos abaixo/acima dos limites e e-mail inválido; confirma pela interface duas reservas com clientes e rovers independentes, usando nome/passaporte de 3/5 e 120/30 caracteres. | Mensagens de validação, preservação dos demais campos e nome/passaporte completos nos dois recibos, sem truncamento. | `tests/kiosk.spec.ts`: valida limites dos campos |
| @N08 | RF-21, RF-23 | Insere reserva confirmada para o passaporte e tenta reservar outro rover da fixture. | Recusa explicativa e todos os dados mantidos. | `tests/kiosk.spec.ts`: recusa passaporte que já possui reserva |
| @N09 | RF-21, regra 4.1 | Abre rover disponível, preenche dados e insere reserva concorrente de outra pessoa antes de confirmar. | Recusa por indisponibilidade e dados mantidos. | `tests/kiosk.spec.ts`: recusa confirmação se outra pessoa reservar |
| @N10 | RF-32, RF-34, RF-36 | Gera reserva nova pela interface. | Encontra pelo código e passaporte, em minúsculas e com espaços nas pontas. | `tests/kiosk.spec.ts`: consulta reserva recém-criada |
| @N11 | RF-35, RF-37 | Insere ordem cancelada e cria reserva confirmada para pesquisa parcial. | Ambas as buscas exibem “Nenhuma reserva encontrada”. | `tests/kiosk.spec.ts`: não encontra reserva cancelada nem valor parcial |
| @N12 | RF-33 | Abre formulário e envia sem preencher. | Campo fica inválido e o formulário informa erro de preenchimento. | `tests/kiosk.spec.ts`: exige valor no campo de busca |

## Bônus em `tests/bonus.spec.ts`

| Tag | Regra | Preparação e prova |
| --- | --- | --- |
| @B1 | RF-41, RF-43 | Formulário preenchido. Sem aviso aos 74.999 ms, aviso aos 75.000 ms, ainda presente aos 89.999 ms e início aos 90.000 ms. |
| @B2 | RF-31 | Reserva própria. Confere o mesmo código até 59.999 ms e o início aos 60.000 ms, sem clicar em Concluir. |
| @B3 | §4.2 | Kysely cria duas reservas confirmadas. O passaporte B é o código A. A consulta deve trazer código, nome e modelo de A. |

A fixture clock instala e pausa o relógio antes de navegar. O tempo virtual só avança depois do último preenchimento em B1 ou da apresentação do recibo em B2. Cada segundo da contagem é conferido.

## Teste adicional

O teste adicional, `tests/environment.spec.ts`, é a verificação de ambiente da Etapa 0. Ele confirma a tela inicial, dez cards do catálogo e ao menos um rover disponível. Não faz parte da matriz N01–N12.
