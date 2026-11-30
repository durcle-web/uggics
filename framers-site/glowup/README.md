# Glow Up Challenge (páginas /en /uk /es /in /it)

Estas 5 páginas foram trocadas pela oferta do Glow Up Challenge no layout do Asuno.
`/`, `/clips`, `/es2`, `/store` e `/quiz` não foram alteradas.

- `app.js`: Meta Pixel (2 pixels, `PageView`, `ViewContent`, `Scroll50/90`, `TimeOnPage30s`),
  contagem regressiva, botão fixo no celular e checkout Hotmart em overlay.
  `ClickCTA` dispara no clique e `InitiateCheckout` só quando o overlay abre.
  Repassa `?country=` como `sck` e os `utm_*` ao link da Hotmart.
- `glowup.css`: estilos (build do Tailwind). `img/`: imagens geradas por IA (Higgsfield) e a logo.
- Link de checkout: constante `CHECKOUT` no topo de `app.js` (hoje o mesmo de antes; troque o produto na Hotmart).
- O código-fonte React (componente `AsunoLanding`) está em `durcle-web/framers-8e7c6b1f`.

Não há depoimentos, nota de avaliação nem fotos de antes/depois de propósito: só entram com dados reais.
A contagem de 10:15 reinicia a cada visita; se a oferta não acaba de verdade, remova o bloco "Contagem regressiva" de `app.js`.
