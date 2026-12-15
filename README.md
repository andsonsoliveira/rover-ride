# Rover Ride — suíte de testes do Kiosk

Suíte Playwright com TypeScript do desafio Rover Ride, Método ADT do Papito. Os **16 testes** verificam a abertura do Kiosk e os fluxos de locação e consulta: catálogo de dez rovers, ordenação por diária, disponibilidade, cálculo de uma a três diárias, confirmação e recibo, idade mínima de 18 anos, validação dos dados, exclusividade de passaporte, disputa pelo mesmo rover e busca de reservas.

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

Os [cenários da Etapa 1](docs/kiosk/README.md) descrevem um escopo maior, incluindo casos de retomada do atendimento. A cobertura automatizada atual está limitada aos casos acima. A [arquitetura da suíte](docs/arquitetura.md) detalha o mapeamento. Este repositório contém os testes e a documentação; a aplicação acadêmica fica em `../rover-ride-app`.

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

A suíte usa Kysely e PostgreSQL para consultar o catálogo e criar dados sintéticos. A aplicação de destino e os testes precisam apontar para o **mesmo projeto Supabase de testes**, com migrations e seed já aplicadas pelo setup oficial do aplicativo e o catálogo inicial de dez rovers.

O [.env.example](.env.example) documenta as variáveis com uma conexão fictícia. Mantenha os valores reais somente no ambiente ou no `.env` ignorado pelo Git.

Na raiz da suíte, execute:

```bash
yarn db:configure
```

O [script de configuração](scripts/configure-database-url.mjs) solicita a senha PostgreSQL com entrada oculta, testa a conexão com `SELECT 1` e grava `DATABASE_URL` no `.env` local, preservando as outras variáveis. O host, o usuário e o banco estão definidos no script para o projeto Supabase usado neste desafio. Esse comando não cria tabelas nem aplica migrations ou seed. Para outro projeto, forneça a `DATABASE_URL` correspondente pelo ambiente ou pelo `.env` local.

As fixtures criam rovers e clientes sintéticos e removem as reservas e os rovers próprios ao finalizar os casos. Evite execuções simultâneas contra o mesmo banco, pois há verificações da contagem do catálogo. Não versione `.env`, senhas ou tokens; o `.gitignore` exclui os arquivos locais de configuração e os artefatos de execução.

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

Screenshots e traces são mantidos para falhas, inclusive com zero retries; vídeos estão desativados. Relatórios e artefatos de execução são ignorados pelo Git. As evidências revisadas da Etapa 2 permanecem versionadas:

- [Reserva confirmada: resultado](output/reserva-confirmada.md) e [imagem do recibo](output/evidence/reserva-confirmada.png).
- [Reserva recusada: resultado](output/reserva-recusada.md) e [imagem da recusa](output/evidence/reserva-recusada.png).

## GitHub Actions

O workflow [Rover Ride tests](.github/workflows/tests.yml) executa a suíte em cada `push`, por solicitação manual e diariamente às **12:00 UTC (08:00 em Manaus)**. As execuções compartilham um grupo de concorrência para evitar duas suítes simultâneas no mesmo Supabase. O job instala as dependências e o Chromium com as bibliotecas de sistema e executa `yarn test`.

O workflow lê `BASE_URL` de `${{ vars.BASE_URL }}`. Em **Settings → Secrets and variables → Actions → Variables**, mantenha a variável do repositório `BASE_URL` com o valor `https://rover-ride-rouge.vercel.app`. Configure `DATABASE_URL` como segredo do repositório em **Settings → Secrets and variables → Actions → New repository secret**, usando a conexão ao mesmo banco da aplicação.

Para iniciar manualmente, abra **Actions → Rover Ride tests → Run workflow**. Ao terminar, abra a execução e baixe em **Artifacts** o pacote `rover-ride-playwright-<número>`, que contém `reports/html/`, `reports/junit.xml` e `test-results/`. O upload é solicitado mesmo quando os testes falham, e os artefatos ficam disponíveis por 14 dias. Uma falha definitiva mantém o job com status de falha.

## Cenários, referências e prompts

- [Cenários e rastreabilidade do Kiosk](docs/kiosk/README.md): [catálogo](docs/kiosk/catalogo.md), [diárias](docs/kiosk/diarias.md), [dados e confirmação](docs/kiosk/dados-e-confirmacao.md), [recibo](docs/kiosk/recibo.md), [consulta](docs/kiosk/consulta.md) e [inatividade](docs/kiosk/inatividade.md).
- Materiais oficiais: [requisitos](docs/requirements.md) e [schemas](docs/schemas.md). A instalação acadêmica está no README do pacote `rover-ride-aluno-52831e3.zip`.
- Prompts: [Etapa 0](docs/prompts/etapa-0.md), [Etapa 1](docs/prompts/etapa-1.md), [Etapa 2](docs/prompts/etapa-2.md), [Etapa 3](docs/prompts/etapa-3.md), [Etapa 4](docs/prompts/etapa-4.md), [Etapa 5](docs/prompts/etapa-5.md) e [Etapa 6](docs/prompts/etapa-6.md).
- [Prompt da revisão final](docs/prompts/revisao-final.md) e [registro de skills](docs/skills/README.md).
- Validações registradas: [suíte da Etapa 3](output/etapa-3.md), [Vercel na Etapa 4](output/etapa-4.md) e [relatórios na Etapa 5](output/etapa-5.md).
- [Documentação do Playwright](https://playwright.dev/docs/intro).
