# Site do grupo de ofertas

Página de **uma tela só** (cabeçalho e hero, sem seções abaixo), estática, no visual do context.dev (fundo branco, azul #2563eb, matriz de pontos), com o GIF da forja como fundo do hero e as bordas em gradiente até o branco.

Para ver: dê dois cliques em `index.html` (ou rode `python3 -m http.server` nesta pasta).

## Arquivos

- `framers-site/index.html`: a página (raiz do durcle.com)
- `framers-site/estilo.css`: o visual
- `framers-site/app.js`: dados e comportamento. **Tudo o que você edita está no bloco `CONFIG` no topo.**
- `framers-site/img/hero.gif`: o GIF do hero (640x480, 71 quadros, em loop)

## O que preencher no `CONFIG` (app.js)

| Campo | O que é |
|---|---|
| `WHATSAPP_URL` | Link de convite do grupo. Hoje é `https://chat.whatsapp.com/SEU_CODIGO_AQUI`, que não funciona. Vale para todos os botões "Entrar" |
| `PALAVRAS` | Palavras que giram no título "As melhores promoções de ..." |
| `ONLINE` | O "47 pessoas online agora". É um número fixo, sem variação automática. Use um número real ou `null` para esconder |

No HTML, troque "Grupo de Ofertas" pelo nome do grupo (title e cabeçalho).

## Marca e logo (decisão: manter a do grupo)

O site usa **a marca e a logo do próprio grupo**: o nome "Grupo de Ofertas" e o ícone de pontos azuis. Não use marca nem logo do context.dev, nem logos das lojas no lugar da marca do grupo.

Onde a marca aparece (troque tudo junto se o nome mudar):
- `framers-site/index.html`: `<title>`, cabeçalho (texto e ícone em SVG) e favicon (SVG na linha `<link rel="icon">`).

## Pontos de atenção

- **"Online agora".** Se o número não for real, coloque `ONLINE: null`. Número inventado em página de venda engana o visitante.
- **Fontes.** Rethink Sans e Doto vêm do Google Fonts. Sem internet, aparece uma fonte substituta.

## Tela única

A página tem só o cabeçalho e o hero. Os três botões ("Entrar grátis", "Entrar no WhatsApp - Grátis" e "Ver últimas ofertas") abrem o grupo. Não há menu, rodapé nem botão fixo. O hero ocupa a altura da tela; só em celulares bem pequenos (375x667) sobra uma rolagem curta.
