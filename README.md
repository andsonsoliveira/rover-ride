# Rover Ride — suíte de testes do Kiosk

Suíte de 16 testes em Playwright e TypeScript para o Kiosk do desafio Rover Ride, do Método ADT do Papito.

O [teste de ambiente](tests/environment.spec.ts) verifica a tela inicial e o carregamento do catálogo. A tabela reúne os [12 testes da matriz](tests/kiosk.spec.ts) e os [três bônus](tests/bonus.spec.ts).

| Tag | Cobertura |
| --- | --- |
| `@N01` | Dez rovers ordenados por diária e código. |
| `@N02` | Rover reservado indisponível, sem preço e sem avanço ao clicar. |
| `@N03` | Rádio marcado e total no rodapé para uma, duas e três diárias. |
| `@N04` | Confirmação da locação, conteúdo e privacidade do recibo. |
| `@N05` | Indisponibilidade no catálogo após confirmar a reserva. |
| `@N06` | Aceite de quem completa 18 anos hoje e recusa de quem completa amanhã. |
| `@N07` | Limites inválidos de nome e passaporte, e-mail inválido e preservação dos dados após erro; reservas aceitas com nome/passaporte de 3/5 e 120/30 caracteres, conferidos integralmente no recibo. |
| `@N08` | Recusa de passaporte com reserva confirmada, preservando os dados. |
| `@N09` | Recusa quando outra pessoa reserva o rover durante o preenchimento. |
| `@N10` | Consulta por código e passaporte com normalização de espaços e maiúsculas. |
| `@N11` | Ausência de resultado para reserva cancelada e código parcial. |
| `@N12` | Obrigatoriedade do campo de consulta. |
| `@B1` | Aviso aos 75 segundos sem interação e retorno ao início aos 90 segundos. |
| `@B2` | Recibo da reserva visível até o retorno automático aos 60 segundos. |
| `@B3` | Prioridade do código da reserva quando o mesmo termo é passaporte de outro cliente. |

Para executar só os bônus, use `yarn test --grep '@B[123]'`. B1 e B2 usam o relógio do Playwright.

**Problema conhecido** — [primeira seleção de diárias com cache frio](output/bug-diarias.md). O teste N03 segue pelo catálogo.

Nem todos os cenários de docs/kiosk/ viraram teste automatizado. Eles são as especificações por exemplos da Etapa 1; a automação da Etapa 3 cobre os casos obrigatórios N01–N12, e incluí também os três bônus.

## Instalação

Use Node.js **22.14.0 (ou versão 22.x posterior)** e Yarn Classic **1.22.22**, conforme o [package.json](package.json). O GitHub Actions usa Node.js 22.14.0. Na raiz deste repositório:

```bash
yarn install --frozen-lockfile
yarn playwright install chromium
```

O `yarn.lock` fixa as dependências. Em Linux, para instalar também as bibliotecas de sistema exigidas pelo navegador, use:

```bash
yarn playwright install --with-deps chromium
```

## Configuração do banco

A suíte e o Kiosk usam o mesmo projeto Supabase de testes, com migrations aplicadas e dez rovers no catálogo inicial.

O [.env.example](.env.example) documenta as variáveis com uma conexão fictícia. Mantenha os valores reais somente no ambiente ou no `.env` ignorado pelo Git.

Na raiz da suíte, execute:

```bash
yarn db:configure
```

O [script](scripts/configure-database-url.mjs) pede a senha PostgreSQL, valida a conexão com `SELECT 1` e salva `DATABASE_URL` no `.env`. Para outro projeto, defina a URL diretamente no ambiente ou no `.env`.

Evite execuções simultâneas no mesmo banco. Os testes conferem o tamanho do catálogo.

## Execução local e na Vercel

Para testar localmente, conclua o setup oficial da aplicação e inicie-a em outro terminal. O pacote da aplicação usa Yarn 4.18.0 via Corepack:

```bash
cd ../rover-ride-app
corepack yarn start
```

Na raiz deste repositório, valide os tipos e rode a suíte contra `http://localhost:3000`:

```bash
yarn typecheck
BASE_URL=http://localhost:3000 yarn test
```

`yarn test` também usa essa URL por padrão quando `BASE_URL` não está definida. O Playwright não inicia a aplicação automaticamente.

Para executar contra o Kiosk publicado na Vercel, mantendo a conexão ao banco usado pela aplicação:

```bash
BASE_URL=https://rover-ride-rouge.vercel.app yarn test
```

Para filtrar por tag, use `--grep`. O teste de ambiente não possui tag:

```bash
yarn test --grep '@N04'
BASE_URL=https://rover-ride-rouge.vercel.app yarn test --grep '@N04|@N08'
```

Outros comandos disponíveis:

```bash
yarn test --list
yarn test:headed
yarn test:ui
```

A [configuração do Playwright](playwright.config.ts) usa Chromium, viewport de 1080 × 1920, locale `pt-BR` e um worker. Cada teste roda uma vez, inclusive no CI.

## Relatórios e evidências

As execuções geram HTML em `reports/html/` e JUnit em `reports/junit.xml`. Abra o relatório HTML com:

```bash
yarn report
```

O JUnit pode ser consultado em um editor ou com `less reports/junit.xml`. Screenshots e traces de falhas ficam nas subpastas de `test-results/`. Para localizá-los:

```bash
find test-results -type f \( -name 'test-failed-*.png' -o -name 'trace.zip' \) -print
```

Abra um trace substituindo `PASTA_DO_TESTE` pela pasta encontrada:

```bash
yarn playwright show-trace test-results/PASTA_DO_TESTE/trace.zip
```

Vídeos ficam desativados. As evidências da Etapa 2 estão no repositório.

- [Reserva confirmada: resultado](output/reserva-confirmada.md) e [imagem do recibo](output/evidence/reserva-confirmada.png).
- [Reserva recusada: resultado](output/reserva-recusada.md) e [imagem da recusa](output/evidence/reserva-recusada.png).

## GitHub Actions

O [workflow](.github/workflows/tests.yml) roda a suíte a cada push e diariamente às **12:00 UTC (08:00 em Manaus)**. Para iniciar manualmente, use **Actions → Rover Ride tests → Run workflow**.

Em **Settings → Secrets and variables → Actions**, configure a variável `BASE_URL` com `https://rover-ride-rouge.vercel.app` e o segredo `DATABASE_URL` com a conexão do mesmo banco.

Em **Artifacts**, baixe `rover-ride-playwright-<número>` com os relatórios e as evidências de falha. O pacote fica disponível por 14 dias, inclusive quando os testes falham.

## Documentação

- [Cenários e rastreabilidade do Kiosk](docs/kiosk/README.md): [catálogo](docs/kiosk/catalogo.md), [diárias](docs/kiosk/diarias.md), [dados e confirmação](docs/kiosk/dados-e-confirmacao.md), [recibo](docs/kiosk/recibo.md), [consulta](docs/kiosk/consulta.md) e [inatividade](docs/kiosk/inatividade.md).
- Materiais oficiais: [requisitos](docs/requirements.md) e [schemas](docs/schemas.md). A instalação acadêmica está no README do pacote `rover-ride-aluno-52831e3.zip`.
- [Ferramentas, prompts e skills por etapa](docs/skills/README.md).
- Validações registradas: [suíte da Etapa 3](output/etapa-3.md), [Vercel na Etapa 4](output/etapa-4.md) e [relatórios na Etapa 5](output/etapa-5.md).
- [Documentação do Playwright](https://playwright.dev/docs/intro).

## Decisões e dificuldades

**Cada teste cuida da própria massa.** No começo pensei em usar os rovers do seed, mas um teste que reserva um rover acabava atrapalhando o outro. Por isso a fixture cria rovers e clientes com Faker para cada teste e, no final, apaga as reservas e os rovers que criou, mesmo se o teste falhar. Assim dá para rodar qualquer teste sozinho e em qualquer ordem.

**Um worker só.** O app e os testes usam o mesmo banco no Supabase, e o N01 confere que o catálogo tem exatamente dez rovers. Rodando em paralelo, os rovers criados por outro teste apareciam no catálogo e o N01 quebrava. Preferi deixar a suíte um pouco mais lenta a ter falha aleatória. Pelo mesmo motivo, o workflow do Actions usa um grupo de concorrência, para nunca ter duas execuções ao mesmo tempo no mesmo banco.

**O bug das diárias.** Essa foi a parte que mais deu trabalho. O N03 falhou na Vercel: o cartão de 2 diárias estava marcado, mas o total no rodapé continuava o de 1 diária. Pelo trace, vi que o clique acontecia antes de a página terminar de carregar o JavaScript. Abrindo a tela de diárias direto pela URL, falhou em todas as tentativas; entrando pelo catálogo, passou em todas. Não consegui confirmar a causa dentro do app, então registrei em output/bug-diarias.md e deixei o N03 seguindo o caminho normal do cliente, pelo catálogo.

**Relógio nos bônus.** O B1 e o B2 dependem de 75, 90 e 60 segundos. Esperar esse tempo de verdade deixaria a suíte lenta e instável, então usei o relógio do Playwright (`page.clock`) para avançar o tempo. Com isso dá para testar o limite exato, por exemplo sem aviso em 74.999 ms e com aviso em 75.000 ms.
