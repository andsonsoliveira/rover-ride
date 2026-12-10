# Prompt e contexto — Etapa 5

## Instrução transversal do usuário

> Em todas as etapas do Rover Ride, escreva o código sem comentários. Use nomes claros e mantenha a documentação, os prompts e as skills exigidos pelo desafio.

## Solicitação do usuário

> Execute a Etapa 5 do Rover Ride a partir do commit 9d86b2c.
>
> Revise a configuração existente do Playwright. Configure o relatório HTML em reports/html/ e o JUnit em reports/junit.xml. Use trace: 'retain-on-failure', screenshot: 'only-on-failure' e video: 'off'. A captura precisa funcionar também quando retries for zero. Mantenha o código sem comentários.
>
> Valide tanto o caminho de sucesso quanto o de falha:
>
> 1. Crie um teste temporário que abra o Kiosk e falhe propositalmente em uma asserção. Execute-o, confira se o relatório HTML mostra a falha, se o JUnit a registra e se o trace e a screenshot foram gerados e abrem. Confirme que nenhum vídeo foi produzido. Remova esse teste antes do commit.
> 2. Rode a suíte oficial completa com BASE_URL=https://rover-ride-rouge.vercel.app yarn test. Confira o resultado real nos dois relatórios. Essa deve ser a última execução, para que os relatórios finais reflitam a suíte oficial.
> 3. Atualize o README com os comandos para gerar e abrir os relatórios e localizar as evidências de falha. Registre a validação em output/etapa-5.md, distinguindo a falha proposital do resultado da regressão.
> 4. Confira o diff e o conteúdo preparado para o Git. Preserve as evidências já versionadas da Etapa 2 e mantenha credenciais fora dos artefatos e do commit.
>
> Após validar as entregas, faça um único commit com a mensagem “Etapa 5: configura relatórios e evidências do Playwright”. Informe o resultado da suíte remota, os caminhos dos relatórios e o hash do commit.

## Contexto aplicado

- A configuração anterior já mantinha trace e screenshot apenas em falhas, e a execução local usava zero retries. A Etapa 5 direcionou os relatórios e explicitou `video: 'off'`.
- A validação da falha foi intencional e isolada num teste temporário removido antes da regressão oficial.
- A execução oficial remota foi a última execução da suíte; seus resultados são os que permanecem nos relatórios gerados localmente.
