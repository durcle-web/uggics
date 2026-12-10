# Site do grupo de ofertas

Página de **uma tela só**, estática, com a estética idêntica ao hero do context.dev: barra de anúncio cinza, cabeçalho com duas pílulas, título preto em peso normal, faixas de pontos azuis nas laterais (geradas pelo `app.js`) e o painel azul com cartão branco. O GIF da forja fica dentro do painel azul, no lugar da água animada do original, com as bordas esfumadas no azul. O campo do cartão virou o botão "Entrar no WhatsApp - Grátis".

Para ver: dê dois cliques em `index.html` (ou rode `python3 -m http.server` nesta pasta).

## Arquivos

- `framers-site/ofertas/index.html`: a página (durcle.com/ofertas; a raiz agora é a landing do Vital App)
- `framers-site/ofertas/estilo.css`: o visual
- `framers-site/ofertas/app.js`: dados e comportamento. **Tudo o que você edita está no bloco `CONFIG` no topo.**
- `framers-site/ofertas/img/hero.gif`: o GIF do hero (640x480, 71 quadros, em loop)

## O que preencher no `CONFIG` (app.js)

| Campo | O que é |
|---|---|
| `WHATSAPP_URL` | Link de convite do grupo. Hoje é `https://chat.whatsapp.com/HeQzS5ygR9GFyJ5KQo7a5X?mode=gi_t`. Vale para todos os botões "Entrar" |
| `PIXEL_ID` | Pixel da Meta (hoje `1931454464880959`). Dispara PageView ao abrir a página e Lead a cada clique num botão do WhatsApp. O mesmo ID aparece de novo na tag `<noscript>` logo após o `<body>` do index.html: troque nos dois lugares |
| `PALAVRAS` | Palavras que giram no título "As melhores promoções de ..." |
| `TEXTO_ABAS` | Texto do campo do painel para cada aba (Games, Eletrônicos, Smartphones, Cupons). Hoje todas dizem "Entrar no WhatsApp - Grátis" |

No HTML, troque "Grupo de Ofertas" pelo nome do grupo (title e cabeçalho).

## Marca e logo (decisão: manter a do grupo)

O site usa **a marca e a logo do próprio grupo**: o nome "Grupo de Ofertas" e o ícone de pontos azuis. Não use marca nem logo do context.dev, nem logos das lojas no lugar da marca do grupo.

Onde a marca aparece (troque tudo junto se o nome mudar):
- `framers-site/ofertas/index.html`: `<title>`, cabeçalho (texto e ícone em SVG) e favicon (SVG na linha `<link rel="icon">`).

## Pontos de atenção

- **Fontes.** Rethink Sans e Doto vêm do Google Fonts. Sem internet, aparece uma fonte substituta.

## Tela única

A página tem a barra de anúncio, o cabeçalho e o hero. Todos os botões ("Ver ofertas", "Entrar grátis", "Entrar no WhatsApp - Grátis", "Ver últimas ofertas" e o campo do painel) abrem o grupo. O menu do topo (Games, Eletrônicos, Smartphones, Cupons) só troca a aba ativa do painel, porque não há seções abaixo. Não há rodapé. A tela cabe sem rolagem em 1440x900, 1366x700, 390x844 e 375x667.

## API de Conversões (CAPI)

Cada evento (PageView ao abrir e Lead no clique do WhatsApp) é enviado duas vezes, com o mesmo `event_id`: pelo pixel no navegador e pela função `framers-site/netlify/functions/capi.mjs` no servidor. A Meta junta os dois e conta uma vez só.

O token **não fica no código**. Para ligar:

1. Netlify → o site do durcle.com → **Site configuration → Environment variables → Add a variable**.
2. Nome: `META_CAPI_TOKEN`. Valor: o token gerado no Gerenciador de Eventos (pixel 1931454464880959 → Configurações → API de Conversões → Gerar token de acesso). Marque como segredo, se a opção aparecer.
3. **Deploys → Trigger deploy → Deploy site** para a função ler a variável.
4. Teste em Gerenciador de Eventos → Testar eventos. Opcional: crie `META_TEST_EVENT_CODE` com o código de teste e apague depois.

Sem o token, a função responde 503 e só o pixel do navegador funciona. Variáveis opcionais: `META_PIXEL_ID` (padrão 1931454464880959) e `ALLOWED_ORIGINS` (padrão `https://durcle.com,https://www.durcle.com`).
