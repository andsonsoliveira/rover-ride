# [BUG] - Kiosk ignora a primeira seleção de diárias

**Em aberto · RF-11 e RF-13**

Ao clicar em **2 diárias** logo que a tela do Vega S apareceu, o navegador marcou a opção 2 no formulário. O Kiosk manteve o cartão amarelo em **1 diária** e o total em **USD 52.00**. O esperado era destacar a opção 2 e atualizar o total para **USD 104.00**.

**Nas duas tentativas de uso normal no navegador visível, o problema não apareceu.** Ao abrir a página, localizar o cartão e clicar uma vez, a seleção e o total mudaram corretamente. A URL passou a incluir `?days=2`.

## Como encontramos a falha

Na primeira regressão remota da auditoria de `e5f0495`, o teste `@N03` falhou ao conferir o Total do rodapé. Com um rover de teste a USD 101.25 por diária, o cartão de duas diárias mostrava USD 202.50, mas o rodapé ainda mostrava USD 101.25. O trace registrou o clique antes de alguns módulos JavaScript da tela terminarem de carregar.

Para investigar, repetimos a primeira seleção no Vega S. O Playwright consegue agir em milissegundos. Na tentativa abaixo, iniciou a ação de clique **2 ms depois de registrar o estado inicial**. Esse intervalo mede o tempo entre a leitura e o início da ação, não o tempo desde a abertura da página.

| Registro de 10/12/2026 em UTC | Evento | Opção marcada no formulário | Total no rodapé |
| --- | --- | --- | --- |
| 23:45:53.071 | Leitura inicial | 1 diária | USD 52.00 |
| 23:45:53.073 | Início do único clique no número 2 | — | — |
| 23:45:53.100 | Leitura após o clique | 2 diárias | USD 52.00 |
| 23:45:58.112 | Fim da verificação | 2 diárias | USD 52.00 |

A [captura dessa tentativa](evidence/diarias-primeiro-clique.png) mostra o que o cliente viu ao final. O destaque amarelo e o total continuam coerentes com uma diária. A divergência aparece ao comparar a imagem com o clique registrado no trace e com a opção marcada no formulário. A URL permaneceu sem `?days=2`.

## Como reproduzir

1. Use Chromium em 1080 × 1920, com um contexto novo e cache desativado. Abra diretamente [as diárias do Vega S](https://rover-ride-rouge.vercel.app/rovers/RVR-021) com o rover disponível a USD 52.00.
2. A partir de `DOMContentLoaded`, confira que o rádio de uma diária está marcado e que o rodapé está visível. Clique imediatamente uma única vez no número 2 do cartão de diárias.
3. Compare a opção marcada no formulário, o cartão amarelo e o Total. Na execução registrada, o total permaneceu inalterado durante os cinco segundos de verificação.

| Série inicial com cache desativado | Rede normal | Rede limitada a 300 ms de latência |
| --- | --- | --- |
| Abertura direta | 2 falhas em 2 | 2 falhas em 2 a 100.000 bytes/s |
| Entrada pelo catálogo | 6 sucessos em 6 | 2 sucessos em 2 a 300.000 bytes/s |

Na abertura direta, tanto o clique no rótulo quanto o clique no número visível falharam em tentativas separadas. A falha também ocorreu em rede normal.

## Hipótese em investigação

A tela pode aparecer antes de o JavaScript estar pronto para atualizar a seleção. Um clique imediato do Playwright pode atingir essa janela, enquanto o tempo de localizar o cartão visualmente pode ser suficiente para a página terminar de inicializar. Ainda não foi possível confirmar a causa interna, demonstrar que ela é a mesma nos dois rovers ou concluir que a falha só ocorre com automação.
