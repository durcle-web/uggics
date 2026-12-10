# Landing do Vital App

Página de vendas **em inglês**, no molde do Swipe For Lazy (mesma ordem de seções, barra fixa de compra, rótulos com linha e ícone, cartões em papel), com a identidade do Vital App: céu laranja pintado, sol cobalto, papel creme, fontes Anybody, Archivo e Mrs Saint Delafield.

## Arquivos
- `framers-site/index.html` (raiz do durcle.com): a página
- `framers-site/estilo.css`: o visual
- `framers-site/app.js`: preço, checkout e garantia. **Tudo o que você edita fica no bloco `CONFIG` no topo.**
- `framers-site/img/app-*.webp`: telas reais do app (Hoje, Refeições, Intestino, Sono), capturadas do Vital_App.html

## O que preencher no `CONFIG` (app.js)
| Campo | O que é |
|---|---|
| `PRECO` | Preço exibido no topo, na oferta e na barra fixa. Hoje: `$XX` |
| `CHECKOUT_URL` | Link do checkout, usado em todos os botões de compra. Hoje: `#` |
| `GARANTIA_DIAS` | Dias de garantia. Com `null`, a linha da garantia e a pergunta do reembolso somem |
| `PLATAFORMA` | Onde se pede o reembolso (Hotmart, Stripe, Gumroad...) |

## Seções (na ordem do Swipe)
1. Hero com a pergunta e a palavra em destaque ("Monday", no lugar de "isca")
2. O que está acontecendo: a dor e o contraste "quem desiste na quarta" × "quem mantém"
3. O que você abre ao acordar: a tela Hoje e o quadro de números
4. Por dentro: as 4 telas do app, arrastando pro lado
5. O que tem no app: um cartão por recurso, com o número grande
6. Como usar: 3 passos
7. Oferta, preço e botão
8. Perguntas

## Ficou de fora
- **Depoimentos e "quem está por trás"**: o Swipe tem prints reais de clientes e a história do autor. Não inventei nada disso. Quando houver depoimentos de verdade, entram depois de "Como usar".
- **Materiais do Vital Club**: o zip enviado trazia só a tela de verificação da Vercel, sem o conteúdo do site.
- **Pixel**: ainda não há pixel nesta página.

## Publicação
- A landing é a página principal do durcle.com (pasta `framers-site/`, branch de deploy `claude/hopeful-feynman-v3zgmn`).
- O site do grupo de ofertas saiu da raiz e foi para durcle.com/ofertas (pasta `framers-site/ofertas/`). Ele continua com o pixel 1931454464880959 e a API de Conversões.
- O 404 agora tem a cara do Vital App e leva para a página principal.
