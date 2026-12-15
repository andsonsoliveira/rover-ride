# Etapa 5 — Relatórios

Escopo técnico do prompt original.

Revise a configuração existente do Playwright. Configure o relatório HTML em reports/html/ e o JUnit em reports/junit.xml. Use trace: 'retain-on-failure', screenshot: 'only-on-failure' e video: 'off'. A captura precisa funcionar também quando retries for zero.

Valide tanto o caminho de sucesso quanto o de falha:

1. Crie um teste temporário que abra o Kiosk e falhe propositalmente em uma asserção. Execute-o, confira se o relatório HTML mostra a falha, se o JUnit a registra e se o trace e a screenshot foram gerados e abrem. Confirme que nenhum vídeo foi produzido. Remova esse teste antes do commit.
2. Rode a suíte oficial completa com BASE_URL=https://rover-ride-rouge.vercel.app yarn test. Confira o resultado real nos dois relatórios. Essa deve ser a última execução, para que os relatórios finais reflitam a suíte oficial.
3. Atualize o README com os comandos para gerar e abrir os relatórios e localizar as evidências de falha. Registre a validação em output/etapa-5.md, distinguindo a falha proposital do resultado da regressão.
4. Confira o diff e o conteúdo preparado para o Git. Preserve as evidências já versionadas da Etapa 2 e mantenha credenciais fora dos artefatos e do commit.
