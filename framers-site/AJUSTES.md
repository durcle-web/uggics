# Ajustes do site FRAMERS (durcle.com/es)

Contexto: esta pasta é uma cópia estática do site que estava no Lovable. Ela será hospedada fora do Lovable (Vercel, Netlify ou Cloudflare Pages). A oferta principal é a página `/es` (LATAM: Colômbia, República Dominicana, Chile, Argentina). O checkout é um overlay da Hotmart e está funcionando bem. Não mexa no checkout.

Anúncio atual (o que a página precisa confirmar): "Framers Emulator trae juegos de consola y PC a tu celular" e "GTA 5 en tu iPhone o Android". Pagamento único, acesso de por vida.

## Regras que não podem ser quebradas
1. Não remova nem altere o Meta Pixel (`1817580416258631` e `1525335515584061`) nem os eventos `PageView` e `ViewContent`.
2. Não mude o link da Hotmart: `https://pay.hotmart.com/X105105907P?checkoutMode=2&off=lkpibdcw`.
3. Copy em espanhol neutro (LATAM), frases curtas, sem travessões.
4. Não invente resultados, números, depoimentos, urgência ou preços. Só cite o que for real.
5. Mantenha o visual atual. Ajuste textos e comportamento, não o design.

## Ajustes, em ordem de prioridade

### 1. Alinhar a página com o anúncio (celular)
Hoje a `/es` vende "Pack de 424 juegos de PC por €7.20 EUR" e fala de "PC de gama baja". As palavras celular, iPhone, Android e emulador não aparecem.
- Trocar o título e o subtítulo para deixar claro que os jogos rodam no celular (iPhone e Android).
- Revisar todos os blocos que falam de PC e adaptar para celular, se o produto for de celular.
- Explicar em poucos passos como funciona no celular.

### 2. Mostrar o preço real na página
Hoje a `/es` esconde o preço ("un precio simbólico"). Nos metadados há valores e moedas diferentes: título €7.20 EUR, valor interno USD 5,30 e ViewContent 17,99 BRL.
- Mostrar o preço real na página, numa moeda só e igual ao checkout. **Preencher com o valor que o Vinicius passar.**
- Corrigir o `<title>`, o JSON-LD e o `value`/`currency` do ViewContent para esse mesmo valor e moeda.

### 3. Disparar o InitiateCheckout só quando o checkout abrir
Hoje o `InitiateCheckout` é disparado no `onClick` de todos os botões, antes do checkout carregar. Isso infla o IC com curiosos.
- Disparar `InitiateCheckout` só quando o overlay da Hotmart carregar de fato.
- No clique do botão, disparar um evento personalizado (ex.: `fbq('trackCustom','ClickCTA')`) para não perder esse dado.

### 4. Prova social e urgência
A página tem "Más de 4.000 gamers", depoimentos com nome e cidade, "99% OFF", "Descuento exclusivo por tiempo limitado" e bônus de "$339.94".
- Manter só o que for real e comprovável. **Confirmar com o Vinicius antes de remover ou manter cada item.**

### 5. Parâmetro de país e rastreamento
O `?country=XX` (CO, DOP, CL, AR) não faz nada hoje.
- Ler o `country` da URL e repassar ao link da Hotmart como `sck=` (ex.: `sck=CO`), junto com os `utm_*` que vierem na URL, para saber qual país vende.

### 6. Limpeza técnica para sair do Lovable
- Remover o script de eventos do Lovable (`/__l5e/trackevents`), que dá erro fora de lá.
- Trocar canonical e hreflang de `framers.lovable.app` para `durcle.com`.
- Opcional: trazer as capas da Steam e as fontes do Google para a pasta local.

## Como testar antes de publicar
1. Rodar `python3 -m http.server 8080` na pasta e abrir http://127.0.0.1:8080/es?country=CO.
2. Conferir no celular (modo responsivo) se o texto, o preço e os botões estão certos.
3. Com a Meta Pixel Helper, confirmar `PageView` e `ViewContent` ao abrir, `ClickCTA` no clique e `InitiateCheckout` só quando o checkout abrir.
4. Confirmar que o checkout da Hotmart abre normalmente e que o link leva o `sck` do país.
