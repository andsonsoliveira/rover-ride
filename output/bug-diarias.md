# [BUG] - Kiosk ignora a primeira seleção de diárias

Em aberto. Na Vercel, com Chromium em 1080 × 1920, cache desativado e um contexto novo por tentativa, o total pode ficar incorreto após a primeira escolha.

1. Abra diretamente [as diárias de Vega S](https://rover-ride-rouge.vercel.app/rovers/RVR-021) com o rover disponível a USD 52.00.
2. Assim que a página exibir uma diária marcada e o total de USD 52.00, clique uma vez no número 2 do cartão de diárias.
3. Compare o rádio marcado, o rodapé e a URL.

**Esperado** conforme RF-11 e RF-13 — duas diárias marcadas e Total de USD 104.00.

**Observado** — o rádio nativo mudou para 2, mas o rodapé continuou em USD 52.00 durante os cinco segundos da asserção. A URL permaneceu sem o parâmetro de diárias. A [captura após o clique](evidence/diarias-primeiro-clique.png) mostra o estado visual.

Na abertura direta a partir de DOMContentLoaded, falharam 2 de 2 tentativas em rede normal e 2 de 2 com latência de 300 ms e download limitado a 100.000 bytes/s. Em cada condição houve um clique no label e outro no número visível, em contextos distintos. Pelo catálogo passaram 6 de 6 em rede normal e 2 de 2 com 300 ms e 300.000 bytes/s.

Na auditoria de e5f0495, o clique ocorreu antes do fim do carregamento dos módulos de diárias. O cartão de uma diária continuou destacado e o total ficou em USD 101.25 em vez de USD 202.50. O atraso na ativação da página é uma hipótese. A causa interna e a equivalência entre os dois casos permanecem inconclusivas.
