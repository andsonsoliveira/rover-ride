# Execução — reserva recusada por passaporte ocupado

- Cenário de origem: `docs/kiosk/dados-e-confirmacao.md`, “Explicar impedimento por passaporte ocupado”.
- Data/hora observada: 10/12/2026, aproximadamente 14:37 America/Manaus.
- Ferramenta: Playwright MCP conectado ao navegador Chromium pelo Codex.
- Ambiente: Kiosk em `http://localhost:3000`, Supabase exclusivo do Rover Ride. A reserva anterior `LR-FHVX3Z` permanecia confirmada para `RRTEST001`.
- Dados sintéticos da tentativa recusada: Ana Rover Ride 2, `ana.rover2@example.com`, passaporte `RRTEST001`, nascimento `10/12/2000`; rover Vega S (`RVR-021`), uma diária. O rover estava disponível e o passaporte já tinha reserva confirmada.
- Resultado esperado: recusar a reserva com mensagem explicativa e preservar os dados preenchidos.
- Observação: a aplicação permaneceu na etapa “Seus dados”, mostrou o alerta “Este passaporte já possui uma locação.” e manteve nome, e-mail, passaporte e nascimento preenchidos.
- Status: **PASSOU** para o comportamento observado.
- Evidência: [recusa por passaporte ocupado](evidence/reserva-recusada.png).

O teste confirma a recusa por passaporte ocupado; não avalia outros motivos de recusa nem conflitos de mensagem.
