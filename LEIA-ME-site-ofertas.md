# Site do grupo de ofertas

Página única, estática, no visual do context.dev (fundo branco, azul #2563eb, matriz de pontos), com o GIF da forja como fundo do hero e as bordas em gradiente até o branco.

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
| `NUMEROS` | 200.000+, 100+, 150+ e 30+. Use só números reais do grupo |
| `LOJAS` | Lojas mostradas pelo nome (sem logo de terceiros) |
| `OFERTAS` | Os cartões de "Últimas ofertas publicadas" |

No HTML, troque "Grupo de Ofertas" pelo nome do grupo (title, cabeçalho e rodapé).

## Marca e logo (decisão: manter a do grupo)

O site usa **a marca e a logo do próprio grupo**: o nome "Grupo de Ofertas" e o ícone de pontos azuis. Não use marca nem logo do context.dev, nem logos das lojas no lugar da marca do grupo.

Onde a marca aparece (troque tudo junto se o nome mudar):
- `index.html`: `<title>`, cabeçalho (texto e ícone em SVG), rodapé (nome e ©) e favicon (SVG na linha `<link rel="icon">`).

## Ofertas: só 5 de 12

Você pediu 12 cartões, mas só tenho dados de 5 produtos, e só do PS5 tenho preço (R$ 3.337,77 no Pix). Os outros 4 aparecem com "Preço atualizado no grupo" e sem loja. Não inventei preços nem lojas. Mande loja, produto e preço reais das 12 ofertas e eu completo.

## Pontos de atenção

- **Números e "online agora".** Se não forem reais, tire. Número inventado em página de venda engana o visitante.
- **"Lojas parceiras".** Só use se houver parceria ou programa de afiliados com essas lojas. Se os links do grupo forem de afiliado, vale avisar no rodapé.
- **Logos.** As lojas aparecem pelo nome escrito. Usar o logo oficial pede autorização da marca.
- **Fontes.** Rethink Sans e Doto vêm do Google Fonts. Sem internet, aparece uma fonte substituta.
