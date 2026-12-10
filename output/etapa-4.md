# Validação da Etapa 4 — Kiosk na Vercel

## Publicação

- Aplicativo: Rover Ride Kiosk, vinculado ao projeto Supabase `rover-ride` (`syzdmgqvlajatycbaine`).
- URL pública de produção: <https://rover-ride-rouge.vercel.app>
- Publicação: `yarn dist` no pacote do aplicativo e `npx vercel deploy --prebuilt --prod` dentro de `dist/`, conforme `README.md` do pacote oficial.
- A DATABASE_URL permaneceu no `.env` ignorado da suíte. O diretório `dist/` publicado fica na pasta irmã do repositório de testes; não contém `.env` nem DATABASE_URL.

## Configuração e origem

`playwright.config.ts` define `baseURL` a partir de `BASE_URL`, mantendo `http://localhost:3000` como fallback. O smoke test e os testes N01–N12 usam `page`/fixture `{ app }` e navegação relativa nos Page Objects, portanto mantêm a execução local e seguem a mesma origem remota quando BASE_URL é fornecida.

Playwright MCP abriu `https://rover-ride-rouge.vercel.app/` e confirmou o título do Kiosk. A navegação até `/rovers` permaneceu em `https://rover-ride-rouge.vercel.app/rovers`; o catálogo carregou com dez rovers. Uma execução adicional do smoke test com `DEBUG=pw:api` registrou o Chromium navegando para a origem Vercel e depois para `/rovers`.

## Execução remota

Comando executado na raiz da suíte:

```bash
BASE_URL=https://rover-ride-rouge.vercel.app yarn test
```

Resultado real: **13 passed (1.4 min)**, sem falhas. Foram executados o smoke test `tests/environment.spec.ts` e os doze casos da matriz oficial `@N01` a `@N12` em Chromium. A variável BASE_URL apontou ao domínio de produção durante toda a execução; a origem observada pelo navegador Playwright MCP foi o mesmo domínio Vercel.

## Revisão de segurança e massa

Os 13 testes passaram sem alteração das asserções da matriz. A suíte manteve a geração e a limpeza limitadas às massas próprias de cada teste. O diff desta etapa contém somente documentação do relatório, prompt e registro de skills; nenhum arquivo `.env`, DATABASE_URL, senha do banco ou token Vercel foi preparado para o commit.
