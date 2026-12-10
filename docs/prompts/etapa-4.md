# Prompt e contexto — Etapa 4

## Instrução transversal do usuário

> Em todas as etapas do Rover Ride, escreva o código sem comentários. Use nomes claros e mantenha a documentação, os prompts e as skills exigidos pelo desafio.

## Solicitação do usuário

> Execute a Etapa 4 a partir do commit 1c6e596.
>
> Localize o README do pacote oficial do aplicativo, leia a seção “Publicar na Vercel” e siga as instruções para publicar o Kiosk ligado ao projeto Supabase rover-ride. Se a Vercel pedir autenticação, abra o fluxo para eu fazer login. Mantenha a DATABASE_URL no ambiente da suíte e fora dos arquivos publicados do Kiosk.
>
> Configure o Playwright para ler o endereço do Kiosk de BASE_URL. Confira se o smoke test e os testes @N01 a @N12 respeitam essa configuração, inclusive nos Page Objects e nas fixtures. Preserve a execução local.
>
> Abra o endereço publicado e confirme que o catálogo carrega. Execute os 13 testes com BASE_URL apontando para a Vercel. Verifique também a origem efetivamente aberta pelo navegador para comprovar que a execução usou o sandbox remoto.
>
> Registre em output/etapa-4.md a URL pública do Kiosk, o comando utilizado, a quantidade de testes e o resultado real. Se houver falha, investigue e registre a causa. Mantenha as asserções da matriz oficial e a limpeza restrita à massa criada pelos testes.
>
> Após a suíte completa passar contra a Vercel, revise o diff, confira que não há credenciais nos arquivos preparados e faça um único commit com a mensagem “Etapa 4: valida a regressão do Kiosk na Vercel”. Mantenha o código sem comentários.
>
> Ao terminar, informe a URL publicada, o resultado da execução remota e o hash do commit.

## Contexto aplicado

- O README oficial do aplicativo orienta gerar `dist/` com `yarn dist` e publicar esse diretório com `npx vercel deploy --prebuilt --prod`.
- A suíte já usa `process.env.BASE_URL` com fallback local `http://localhost:3000`; os Page Objects navegam por caminhos relativos e as fixtures usam o `page` configurado pelo Playwright.
- A DATABASE_URL permanece no `.env` ignorado do repositório da suíte. O deploy foi executado do `dist/` em uma pasta irmã, sem `.env` nem DATABASE_URL.
