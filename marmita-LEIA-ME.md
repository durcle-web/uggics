# Marmita na Cesta: landing em /marmita

Landing de vendas pronta, mobile first, em pt-BR. Estrutura e visual modelados na página atual do Glow Up (`/es`). Nenhuma página do Glow Up foi alterada.

Este arquivo fica na raiz do repositório, fora da pasta `framers-site/`, para não ser publicado no site.

## O que ficou pronto

| Arquivo | O que é |
|---|---|
| `framers-site/marmita/index.html` | A página (rota `/marmita`) |
| `framers-site/marmita/marmita.css` | Estilo próprio (não depende do CSS do Glow Up) |
| `framers-site/marmita/app.js` | Botão fixo, checkout da Hotmart, pixel e campos opcionais. **Todo o que você preenche está no bloco `CONFIG` no topo.** |
| `framers-site/marmita/img/` | 12 imagens (veja a seção Imagens) |

Seções, na ordem da página atual: faixa do topo, hero com ilustração do plano da semana, quatro pilares, como funciona, lista de 6 checks, segunda grade, oferta com preço, garantia, tabela comparativa, fecho preto com imagem larga, FAQ, botão fixo no celular e rodapé. São 8 botões de compra, todos iguais.

Para ver no computador, dentro de `framers-site/`: `python3 -m http.server 8099` e abra `http://127.0.0.1:8099/marmita/`.

## Checkout

Todos os botões usam o link que você passou, definido em um só lugar (`CONFIG.CHECKOUT_URL` em `app.js`):

`https://pay.hotmart.com/X105105907P?off=gurj44tu&checkoutMode=10`

- Abre o checkout da Hotmart em janela sobre a página (overlay). Se não carregar em 8 segundos, leva ao checkout em tela cheia.
- Repassa ao checkout os parâmetros `utm_*`, `src` e `sck` da URL atual.
- Antes de anunciar, confira na Hotmart que a oferta `gurj44tu` entrega este produto e cobra **R$27,90**, o preço que a página mostra.

## Pixel da Meta

O ID fica em um só lugar: `CONFIG.PIXEL_ID` em `app.js`, hoje `[PIXEL_ID]`. Enquanto for placeholder, **nenhum script da Meta é carregado**.

Quando o pixel existir, troque `[PIXEL_ID]` pelo número (só dígitos). Eventos enviados:

- `PageView` e `ViewContent` ao abrir (com nome do produto, valor 27,90 e moeda BRL)
- `Scroll50`, `Scroll90` e `TimeOnPage30s`
- `ClickCTA` (personalizado) no clique em qualquer botão
- `InitiateCheckout` só quando o overlay da Hotmart abre de verdade

O trecho `<noscript>` do pixel **não foi incluído**, de propósito, para o ID continuar em um só lugar (ele precisa do número escrito no HTML). Se quiser, adicione depois a imagem de PageView do pixel no fim do `<body>`.

## Placeholders que ainda dependem do Vinicius

Os campos opcionais ficam **escondidos** na página enquanto forem placeholder (nada com colchete aparece para o visitante). Preencha no bloco `CONFIG` de `app.js`:

| Campo | Onde aparece | Hoje |
|---|---|---|
| `PIXEL_ID` | Pixel da Meta | `[PIXEL_ID]` (pixel desligado) |
| `SUPPORT_EMAIL` | Linha de contato no bloco de garantia | `[EMAIL DE SUPORTE A DEFINIR]` (linha escondida) |
| `COMPANY` | Rodapé: © 2026 ... | `[NOME DA EMPRESA OU CNPJ A DEFINIR]` (mostra "Marmita na Cesta") |
| `PRICE_END_DATE` | Linha "Preço de lançamento até ..." na oferta | `[DATA REAL A DEFINIR]` (linha escondida). Só preencha se o fim do preço for real. |
| `TERMS_URL`, `PRIVACY_URL` | Links do rodapé | `#` (**não abrem nada ainda**) |

No HTML (`index.html`), em comentários:

- `[DOMÍNIO A CONFERIR]`: quando houver domínio, adicione `canonical`, `og:url` e `og:image` (URL absoluta).
- `[PROVA REAL AQUI]`: espaço reservado logo depois do hero. Só entra com print ou vídeo real de cliente, com autorização. Sem isso, a seção não existe.
- `[NOME DA MARCA OU PERSONA A DEFINIR]` e `[@ A CONFERIR]` não são usados: a página não tem seção "Quem fez" nem Instagram. A marca exibida é "Marmita na Cesta".

## Imagens

Geradas no Higgsfield, recortadas e convertidas para WebP. Todas sem pessoas e sem texto. Hero, pilares e imagem larga: GPT Image 2 (qualidade baixa, 1k). Logo: Soul 2.0 (1:1, 2k).

| Arquivo | Proporção | Onde |
|---|---|---|
| `hero.webp` | 4:3 | Hero (moldura amarela) |
| `pilar-receitas.webp`, `pilar-cardapios.webp`, `pilar-lista.webp`, `pilar-domingo.webp` | 4:5 | Os quatro cartões da primeira grade |
| `pilar-*-43.webp` | 4:3 | Os mesmos quatro, recorte da segunda grade |
| `wide.webp` | 16:9 | Fecho preto |
| `logo.webp` | 1:1 | Logo (topo e rodapé), com cantos arredondados por CSS. Gerada com o prompt de logo do briefing |
| `favicon.png` | 64x64 | Ícone da aba |

Pontos de atenção:

- **Qualidade baixa** (cerca de 880 a 1170 px de largura). Serve para a página no celular. Se quiser mais nitidez, regere em qualidade média ou alta.
- Testei o Soul 2.0 também no hero e descartei: ele escreveu letras ilegíveis no painel da air fryer, e a regra é não ter texto na imagem. Para a logo ele funcionou, porque a cena é só um pote de vidro.
- **São ilustrações geradas por IA**, com o aviso no rodapé. O briefing recomenda trocar por fotos reais depois que alguém fizer pelo menos 5 receitas. Só escreva "receitas testadas" se forem testadas de verdade.
- Custo: 3,24 créditos do Higgsfield no total (hero, 4 pilares e imagem larga, mais dois testes de modelo e a logo). Sobraram cerca de 0,28.

### O teste grátis do Higgsfield não funciona no Claude Code

Tentei gerar com o teste grátis (`use_unlim`) e o Higgsfield recusou: **no Claude Code as gerações ilimitadas não estão disponíveis**. Elas existem no Claude chat, no Claude Cowork e no ChatGPT. Por isso as imagens do hero, dos pilares e a larga continuam as de qualidade baixa. Gastei só o saldo pago, e restam cerca de 0,28 crédito.

Para refazer essas imagens de graça e em qualidade melhor, rode os prompts abaixo **no Claude chat com o Higgsfield conectado**, modelo `GPT Image 2.6` (aceita o teste grátis), qualidade média ou alta. Depois exporte em WebP com o nome e a proporção da tabela e troque os arquivos em `framers-site/marmita/img/`. Para os cartões, gere em 4:5 e salve também um recorte 4:3 com o sufixo `-43`.

Sempre confira: nenhuma letra na imagem, comida com aspecto real, nenhuma pessoa. Se vier texto, descarte e gere de novo. Todos os prompts terminam com: `no text, no letters, no logo, no watermark, no typography, no people.`

| Arquivo | Proporção | Prompt |
|---|---|---|
| `hero.webp` | 4:3 | `Photorealistic photo, slight high angle. An open air fryer basket on a Brazilian home kitchen counter, filled with golden roasted chicken thighs and mixed vegetables just finished cooking. Light steam, warm daylight from a window, wooden utensils beside the basket, no brand name on the appliance.` |
| `pilar-receitas.webp` | 4:5 | `Photorealistic overhead photo. Several home-cooked meals in an air fryer basket and two open glass meal-prep containers: shredded chicken with roasted carrots, ground beef with potatoes, a small bowl of farofa. Rustic Brazilian kitchen table, natural window light.` |
| `pilar-cardapios.webp` | 4:5 | `Photorealistic overhead photo. Five identical glass meal-prep containers in a neat row on a light kitchen counter, each with a different homemade lunch: chicken and potatoes, ground beef and vegetables, baked fish and broccoli, chickpeas with squash, eggs with roasted peppers. Soft daylight.` |
| `pilar-lista.webp` | 4:5 | `Photorealistic 45-degree photo. Fresh supermarket groceries by type on a kitchen counter next to an empty air fryer basket: chicken thighs, tomatoes, onions, potatoes, carrots, broccoli, eggs, rice in a clear jar, a small bottle of plain oil with no label. No packaging with writing.` |
| `pilar-domingo.webp` | 4:5 | `Photorealistic overhead photo. A Sunday meal-prep scene: an air fryer basket with diced potatoes cooking, four empty glass containers on the left, a wooden board with raw seasoned chicken on the right, a kitchen towel, warm afternoon light. No hands, no faces.` |
| `wide.webp` | 16:9 | `Photorealistic widescreen photo, slight high angle. Five closed glass meal-prep containers lined up on a kitchen counter, an air fryer slightly out of focus in the background, soft evening daylight, clean Brazilian home kitchen.` |
| `logo.webp` | 1:1 | `Photorealistic overhead product photo, square. A single clear glass meal-prep container from directly above, filled with golden air-fried chicken pieces, roasted potato cubes and bright green broccoli. Soft side window light, light stone counter, shallow depth of field.` |

## Decisões que tomei (confira)

1. **`noindex, nofollow` ligado.** Enquanto os placeholders estiverem abertos, a página não aparece em buscadores. Para liberar, apague a linha `<meta name="robots" ...>` no `index.html`.
2. **Faixa do topo sem contador.** Texto fixo: "Acesso imediato no seu email. Garantia de 7 dias." Não há timer em lugar nenhum.
3. **Links de termos e política apontam para `#`**, como o briefing pediu. Eles não abrem nada. Crie as duas páginas antes de anunciar: links que não abrem derrubam a confiança e podem pesar na revisão da Meta.
4. **Resposta do FAQ "Serve para qualquer air fryer?"**: usei só "Serve para air fryer de cesta comum. O tempo pode mudar um pouco conforme o modelo e a potência do aparelho." Cortei a frase "o guia ensina a conferir o ponto" do material de origem, porque o pedido de geração do ebook não garante esse conteúdo.
5. **Tabela comparativa**: colunas "Marmita na Cesta | Delivery todo dia | Cozinhar do zero todo dia", com cinco linhas que são fatos por definição (cardápio pronto, lista pronta, preparo em um dia, comida feita em casa, não exige cozinhar todo dia). Não cita marcas nem números.
6. **Ilustração do hero**: no lugar do "Dia 1 / Dia 30", um bloco em HTML com "Domingo, 1 tarde de preparo" e "Seg a sex, 5 almoços prontos", com legenda dizendo que é uma ilustração.
7. **Os botões recebem o link por JavaScript.** O `href` no HTML é `#offer`, e o `app.js` troca pelo checkout. Assim o link existe em um só lugar.
8. **Garantia**: bloco próprio antes da tabela comparativa, com o texto base do briefing. O contato só aparece quando `SUPPORT_EMAIL` for preenchido.

## Regras do briefing, conferidas

Conferi por script no texto visível e nos arquivos: nenhum travessão (nem curto nem longo); nenhum preço além de R$27,90; nenhuma porcentagem; nenhum depoimento, nota, número de clientes, economia em reais, "testado", "aprovado", "grátis", "últimas vagas" ou contador; nenhuma palavra de saúde, emagrecimento ou caloria; "nutricionista" aparece só nos três avisos de que o guia não é plano alimentar; nenhum texto, imagem, pixel ou checkout do Glow Up ou do concorrente foi reutilizado.

## Antes de anunciar

- [ ] Existe o produto: o ebook com as 100 receitas, os 4 cardápios, os guias e os 4 bônus que a página promete
- [ ] A oferta `gurj44tu` na Hotmart entrega esse produto e cobra R$27,90
- [ ] Criar o pixel e colocar o ID em `CONFIG.PIXEL_ID`
- [ ] Criar as páginas de termos e de privacidade e preencher `TERMS_URL` e `PRIVACY_URL`
- [ ] Definir e-mail de suporte e empresa ou CNPJ
- [ ] Definir o domínio, e então canonical, `og:url` e `og:image`
- [ ] Remover o `noindex` se quiser a página nos buscadores
- [ ] Trocar as imagens por fotos reais, se possível
- [ ] Testar no celular: botão fixo, overlay do checkout, eventos no Meta Pixel Helper

## O que não foi feito

Nenhum anúncio, campanha, produto extra, upsell ou PDF. Nenhum link de checkout inventado. Nada foi publicado em produção por mim.
