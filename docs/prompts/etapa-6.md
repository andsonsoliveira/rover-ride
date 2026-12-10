# Prompt e contexto — Etapa 6

## Instrução transversal do usuário

> Em todas as etapas do Rover Ride, escreva o código sem comentários. Use nomes claros e mantenha a documentação, os prompts e as skills exigidos pelo desafio.

## Solicitação do usuário

> Execute a Etapa 6 do Rover Ride a partir do commit 322626f.
>
> Confira o estado do Git, a conta autenticada no GitHub e os remotos. Use o repositório rover-ride da minha conta. Se precisar criar o repositório, confirme comigo a visibilidade: o professor aceita público ou privado com acesso para ele. Preserve o histórico das etapas anteriores.
>
> Crie .github/workflows/tests.yml com três gatilhos: push, workflow_dispatch e schedule. Escolha um horário diário e documente no README o horário em UTC e o equivalente em Manaus. Como as execuções usam o mesmo catálogo de 10 rovers, configure a concorrência para evitar duas suítes simultâneas contra o mesmo sandbox.
>
> Use as versões de Node e Yarn compatíveis com o projeto e instale as dependências respeitando o lockfile. Instale o Chromium e as dependências de sistema do Playwright. Configure a variável do GitHub Actions BASE_URL com https://rover-ride-rouge.vercel.app e o segredo DATABASE_URL com o Session pooler já validado no .env local. Transfira o segredo sem exibir seu valor no terminal, nos logs ou nos arquivos versionados.
>
> Rode a suíte completa no workflow. Publique como artefatos o HTML, o JUnit e as evidências de falha nos caminhos reais configurados na Etapa 5. A publicação deve acontecer mesmo se os testes falharem, e uma falha de teste deve deixar o job vermelho.
>
> Documente no README como disparar o workflow e baixar os relatórios. Mantenha o código sem comentários. Revise os arquivos preparados, faça um único commit com a mensagem “Etapa 6: executa a regressão do Kiosk no GitHub Actions” e publique o histórico no GitHub.
>
> Acompanhe a execução real até terminar. Confira no JUnit do artefato se os 13 testes foram executados e verifique se o relatório HTML está presente. Se houver falha, investigue a causa antes de encerrar.
>
> Ao concluir, informe o link do repositório, o link da execução verde mais recente, o resultado dos testes, o horário agendado e o hash do commit.

## Contexto aplicado

- O repositório está no commit `322626f`, com as seis etapas anteriores preservadas no histórico local.
- Node.js 22 e Yarn Classic 1.22.22 correspondem ao ambiente e às declarações do projeto.
- A concorrência usa um único grupo estático para serializar todos os gatilhos contra o mesmo Supabase.
- O segredo DATABASE_URL é enviado diretamente do `.env` para GitHub Actions Secrets por stdin, sem ser impresso ou gravado em arquivo versionado.
