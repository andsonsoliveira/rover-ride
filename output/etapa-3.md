# Revisão e validação da Etapa 3

## Fonte de cobertura

Fonte oficial: matriz de tags N01–N12 transcrita pelo professor e enviada pelo usuário em 10/12/2026. O mapeamento, preparações, ações, asserções e arquivo de cada teste constam em `docs/arquitetura.md`. Requisitos e critérios de dados seguem `docs/requirements.md` e `docs/schemas.md`.

## Validação

- `npx tsc --noEmit`: aprovado.
- `npx playwright test --list`: 13 testes descobertos; 12 casos mapeados de forma individual para N01–N12 e um teste de ambiente da Etapa 0.
- `npx playwright test --list --grep '@N01'` até `--grep '@N12'`: cada tag seleciona exatamente seu caso.
- Cada tag N01–N12 executada isoladamente após o realinhamento: passou.
- Suíte local completa após o realinhamento: **13 passed (1.3 min)**, incluindo N01–N12 e o teste ambiental da Etapa 0.

## Massa e independência

Os testes usam contextos de navegador isolados. Kysely/Faker criam massa exclusiva por teste: rovers com código/modelo aleatórios e clientes/passaportes distintos. Reservas de teste pertencem ao rover ou passaporte daquele caso; o teardown remove apenas as reservas associadas ao rover de teste e, em seguida, o próprio rover. O N06 usa dois rovers próprios. N04–N06 e N10–N11 criam reservas novas quando necessário. Nenhum teste depende da reserva histórica `LR-FHVX3Z`.

## Revisão da matriz

Os casos foram reposicionados para corresponder tag por tag à matriz. N01 consulta os dez rovers cadastrados via Kysely e compara o catálogo inteiro, inclusive rover indisponível, com a ordem por diária e código. N04 verifica os campos permitidos e a privacidade no recibo. N05 confirma e depois testa a indisponibilidade. N06 compara aniversário hoje/amanhã. N07 cobre os limites de nome/passaporte e e-mail inválido. N09 cria a disputa depois de o primeiro cliente preencher os dados. N10 faz duas buscas normalizadas. N11 testa ordem cancelada e valor parcial de reserva confirmada. N12 submete a busca vazia.

A descoberta inicial expôs que a contagem de `rover-tile` era avaliada antes da renderização; o Page Object agora aguarda os dez cards. Um seletor de total do recibo foi refinado para distinguir subtotal e total, que podem ter o mesmo valor. N12 verifica o estado inválido do campo depois do envio sem inferir foco automático.

## 13º teste

`tests/environment.spec.ts` é o teste de fumaça da Etapa 0, mantido além da matriz: valida a tela inicial e o catálogo carregado. Ele não substitui nem duplica asserções da cobertura oficial.
