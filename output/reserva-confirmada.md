# Execução — reserva confirmada e recibo

- Cenário de origem: `docs/kiosk/recibo.md`, “Receber o comprovante da locação”.
- Data/hora observada: 10/12/2026, aproximadamente 14:36 America/Manaus.
- Ferramenta: Playwright MCP conectado ao navegador Chromium pelo Codex.
- Ambiente: Kiosk em `http://localhost:3000`, Supabase exclusivo do Rover Ride, catálogo seedado com 10 rovers. O rover Tycho XR (`RVR-001`) estava disponível no início do fluxo.
- Dados sintéticos: Ana Rover Ride, `ana.rover@example.com`, passaporte `RRTEST001`, nascimento `10/12/2000`; uma diária.
- Resultado esperado: confirmar a reserva, apresentar data/hora, código, rover, valores, pagamento na retirada, nome e passaporte sob “Piloto”, instrução de retirada e omitir e-mail e nascimento.
- Observação: a aplicação confirmou a reserva `LR-FHVX3Z`, Tycho XR (`RVR-001`), uma diária de USD 50.00, total USD 50.00. O recibo mostrou data/hora `10/12/2026 18:36` no horário exibido pela aplicação, “Pagamento na retirada”, “Piloto”, nome, passaporte e instrução para apresentar o código. Não exibiu e-mail nem nascimento.
- Status: **PASSOU**.
- Evidência: [recibo da reserva confirmada](evidence/reserva-confirmada.png).

O recibo mostra 18:36, quatro horas à frente do horário local aproximado. O fuso do produto segue em aberto em L-01.
