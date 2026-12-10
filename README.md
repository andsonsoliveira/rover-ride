# Rover Ride — suíte de testes

Desafio oficial Rover Ride, Método ADT do Papito. Este repositório contém somente a suíte Playwright com TypeScript e os documentos de referência. A aplicação acadêmica fica em `../rover-ride-app`.

## Etapa 0 — ambiente validado

Ambiente conferido: Node 22.14.0, Yarn Classic 1.22.22, Git 2.34.1 e Corepack 0.31.0. O pacote do aplicativo exige Yarn 4.18.0, selecionado pelo Corepack na pasta dele.

Instale as dependências da suíte e o Chromium:

```bash
yarn install --frozen-lockfile
yarn playwright install chromium
```

O `yarn.lock` fixa as versões das dependências. Inicie o aplicativo em outro terminal, após concluir o wizard oficial com um projeto Supabase novo e exclusivo:

```bash
cd ../rover-ride-app
corepack yarn start
```

Valide a suíte:

```bash
yarn typecheck
yarn test
```

## Relatórios e evidências do Playwright

`yarn test` gera o relatório HTML em `reports/html/` e o relatório JUnit em `reports/junit.xml`.
Abra o HTML com:

```bash
yarn report
```

Consulte o JUnit com `less reports/junit.xml`. Em caso de falha, localize a screenshot e o trace com:

```bash
find test-results -type f \( -name 'test-failed-*.png' -o -name 'trace.zip' \) -print
```

Os arquivos ficam em `test-results/`, dentro da pasta criada para o teste. Abra o trace com:

```bash
npx playwright show-trace test-results/<pasta-do-teste>/trace.zip
```

Screenshots e traces são mantidos apenas para falhas, inclusive quando `retries` é zero. Vídeos ficam desativados. Os relatórios e artefatos de execução são ignorados pelo Git; as evidências revisadas e versionadas da Etapa 2 permanecem em `output/evidence/`.

## GitHub Actions

O workflow [`.github/workflows/tests.yml`](.github/workflows/tests.yml) executa a regressão em cada `push`, por solicitação manual e diariamente às **12:00 UTC (08:00 em Manaus, UTC−4)**. As execuções compartilham um grupo de concorrência para não rodar duas suítes simultaneamente contra o mesmo Supabase. O job usa Node.js 22, Yarn Classic 1.22.22, instala as dependências pelo `yarn.lock` e instala o Chromium com as dependências de sistema.

Para executar manualmente, abra a aba **Actions**, selecione **Rover Ride tests** e clique em **Run workflow**. O repositório precisa ter a variável `BASE_URL` configurada pelo workflow e o segredo `DATABASE_URL` em **Settings → Secrets and variables → Actions → New repository secret**; nunca coloque a URL com senha em arquivos ou logs.

Depois que a execução terminar, abra o run em **Actions**, localize **Artifacts** e baixe `rover-ride-playwright-<número>`. O pacote contém `reports/html/`, `reports/junit.xml` e `test-results/`, inclusive screenshots e traces gerados quando uma execução falha. O upload acontece mesmo com falha nos testes, mas uma falha mantém o job vermelho.

O teste de ambiente verifica a tela inicial e o catálogo inicial de dez rovers em `http://localhost:3000`. Deve rodar antes de criar reservas. A configuração aceita outra URL pela variável de ambiente `BASE_URL`. Validação em 10/12/2026:

- Verificação TypeScript (`tsc --noEmit`): aprovada.
- Supabase: migrations e seed aplicadas pelo wizard oficial, conforme saída do terminal do aluno.
- Playwright 1.65.2 / Chromium: `yarn test` executado no terminal do aluno, com **1 passed (3.3s)**. O teste confirmou a tela inicial e os dez rovers disponíveis.
- Arquivos `.env`, estado de autenticação, dependências e relatórios excluídos do versionamento pelo `.gitignore`.

A execução do navegador foi feita no host porque o sandbox da sessão bloqueia o Chromium e o acesso ao servidor local.

## Credenciais e artefatos

Não colocar senhas, tokens, chaves Supabase ou configuração do aplicativo neste repositório. Arquivos `.env`, dependências, relatórios e traces estão ignorados. A suíte de interface não precisa de credenciais Supabase. A publishable key do aplicativo é configurada pelo wizard na pasta irmã; nunca usar secret key ou service role no navegador.

## Histórico por etapa

Fazer um único commit ao concluir cada etapa. Ambiente da Etapa 0 validado. Mensagem do commit de encerramento: `chore: conclui etapa 0 com ambiente e Playwright configurados`.

## Referências

- `docs/requirements.md` e `docs/schemas.md`: materiais oficiais recebidos.
- README do pacote `rover-ride-aluno-52831e3.zip`: instalação acadêmica.
- https://playwright.dev/docs/intro

## Convenção de código

Em todas as etapas, escrever código sem comentários e usar nomes claros. Manter a documentação, os prompts e as skills exigidos pelo desafio.

## Etapa 1 — design de testes

As seis funcionalidades, a rastreabilidade e as lacunas estão em [docs/kiosk/README.md](docs/kiosk/README.md). Os cenários foram revisados contra `docs/requirements.md`; a execução no navegador pertence à Etapa 2. Prompts e registro de skills estão em `docs/prompts/etapa-1.md` e `docs/skills/README.md`.
