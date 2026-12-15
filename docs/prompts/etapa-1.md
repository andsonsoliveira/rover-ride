# Etapa 1 — Design em Gherkin

Escopo técnico do prompt original.

1. Use o `requirements.md` do Rover Ride como fonte de verdade. Com apoio de IA, transforme os requisitos em **especificações por exemplos**, escritas em Gherkin declarativo.
2. Em `docs/kiosk/`, crie **um arquivo `.md` por funcionalidade**. As seis funcionalidades são **catálogo**, **diárias**, **dados e confirmação**, **recibo**, **consulta** e **inatividade**.
3. Escreva os cenários em **Dado, Quando e Então**, descrevendo a condição inicial, a ação do cliente e o resultado observável. Aplique **valores-limite e tabelas de decisão** onde as regras pedirem, especialmente para idade, tamanho dos campos e quantidade de diárias.
4. Registre as lacunas e pendências em `docs/kiosk/README.md`. Quando o requisito deixar uma dúvida, documente a pergunta sem transformá-la em comportamento esperado.
