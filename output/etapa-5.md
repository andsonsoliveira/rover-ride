Criei um teste temporário com uma asserção de título errada para provocar uma falha. Rodei o teste contra a Vercel com `--retries=0`.

```bash
BASE_URL=https://rover-ride-rouge.vercel.app npx playwright test tests/etapa-5-failure.spec.ts --retries=0
```

O relatório HTML mostrou o caso como falho e o JUnit registrou 1 teste e 1 falha.

A screenshot e o trace foram gerados em `test-results/`. Abri os dois e vi no trace a navegação e a asserção que falhou. O Playwright não gera vídeo nesta configuração.

Apaguei o teste temporário e rodei a suíte completa na Vercel.

```bash
BASE_URL=https://rover-ride-rouge.vercel.app yarn test
```

Confirmei no HTML e no JUnit que os 13 testes passaram em 1,4 min (antes dos bônus).
