# Etapa 6 — Testes contínuos

Escopo técnico do prompt original.

Crie .github/workflows/tests.yml com três gatilhos: push, workflow_dispatch e schedule. Escolha um horário diário e documente no README o horário em UTC e o equivalente em Manaus. Como as execuções usam o mesmo catálogo de 10 rovers, configure a concorrência para evitar duas suítes simultâneas contra o mesmo sandbox.

Use as versões de Node e Yarn compatíveis com o projeto e instale as dependências respeitando o lockfile. Instale o Chromium e as dependências de sistema do Playwright. Configure a variável do GitHub Actions BASE_URL com https://rover-ride-rouge.vercel.app e o segredo DATABASE_URL com o Session pooler já validado no .env local.

Rode a suíte completa no workflow. Publique como artefatos o HTML, o JUnit e as evidências de falha nos caminhos reais configurados na Etapa 5. A publicação deve acontecer mesmo se os testes falharem, e uma falha de teste deve deixar o job vermelho.
