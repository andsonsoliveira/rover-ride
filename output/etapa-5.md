# Validação da Etapa 5 — relatórios e evidências

## Caminho de falha controlada

Foi criado temporariamente `tests/etapa-5-failure.spec.ts`, com navegação ao Kiosk em `BASE_URL=https://rover-ride-rouge.vercel.app` e uma asserção de título deliberadamente incompatível. O comando foi:

```bash
BASE_URL=https://rover-ride-rouge.vercel.app npx playwright test tests/etapa-5-failure.spec.ts --retries=0
```

Resultado esperado e observado: **1 falha intencional**; o teste esperava `Título que não corresponde ao Kiosk` e recebeu o título real do Kiosk. O HTML temporário em `reports/html/` mostrou o caso como falho e foi aberto no Chromium. `reports/junit.xml` registrou `tests="1"` e `failures="1"`.

Com zero retries, o Playwright produziu a screenshot `test-results/etapa-5-failure-falha-prop-a92af-dar-relatórios-e-evidências-chromium/test-failed-1.png` e o trace `test-results/etapa-5-failure-falha-prop-a92af-dar-relatórios-e-evidências-chromium/trace.zip`. A screenshot foi aberta e mostrou a página inicial do Kiosk; o trace passou na verificação do ZIP e abriu no Playwright Trace Viewer, mostrando a navegação e a asserção falha. Nenhum `.webm` foi produzido. O teste temporário foi removido antes da suíte oficial; a próxima execução substituiu os relatórios e limpou os artefatos temporários.

## Regressão oficial remota

A última execução de testes foi a suíte oficial completa:

```bash
BASE_URL=https://rover-ride-rouge.vercel.app yarn test
```

Resultado real: **13 passed (1.4m)**, sem falhas, incluindo o smoke test e @N01–@N12. O relatório HTML final em `reports/html/` foi aberto no Chromium e mostrou **All 13 / Passed 13 / Failed 0**. `reports/junit.xml` registra 13 testes e 0 falhas. Esta execução final substituiu o resultado da falha controlada nos dois relatórios.

## Configuração e revisão

`playwright.config.ts` grava HTML em `reports/html/`, JUnit em `reports/junit.xml`, preserva trace e screenshot em falhas com `retries: 0` e desativa vídeo. `README.md` documenta geração, abertura e localização dos artefatos. Os relatórios e `test-results/` são ignorados pelo Git; as evidências versionadas da Etapa 2 continuam em `output/evidence/`.

O `.env` continua ignorado e fora do índice. A publicação do Kiosk e os relatórios foram inspecionados para referências à DATABASE_URL, senha, service role ou tokens; nada disso foi encontrado nos arquivos preparados. O relatório HTML e JUnit são artefatos locais ignorados, não conteúdo do commit.
