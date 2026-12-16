# Landing do Vital App

Página de vendas **em inglês**, no molde do Swipe For Lazy (mesma ordem de seções, barra fixa de compra, rótulos com linha e ícone, cartões em papel), com a identidade do Vital App: céu laranja pintado, sol cobalto, papel creme, fontes Anybody, Archivo e Mrs Saint Delafield.

## Arquivos
- `framers-site/index.html` (raiz do durcle.com): a página
- `framers-site/estilo.css`: o visual
- `framers-site/vital-config.js`: preço, checkout e garantia, **compartilhados pela landing e pelo /quiz**. É o único lugar para mudar o preço.
- `framers-site/img/app-*.webp`: telas reais do app (Hoje, Refeições, Intestino, Sono), capturadas do Vital_App.html

## O que preencher (vital-config.js)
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

## Entrega do app (link escondido)
- **Link do app:** https://durcle.com/app-06lv6qd7v5
- Pasta: `framers-site/app-06lv6qd7v5/` (o `index.html` é o Vital_App.html, mais ícone, manifest e modo offline).
- O endereço não aparece no site, no sitemap nem no robots.txt, e a página manda o Google não indexar.
- **Ponto fraco:** quem tiver o link pode repassar. Se vazar, crie uma pasta com outro nome, apague a antiga e troque o link no e-mail de entrega.

### Texto sugerido para o e-mail de entrega (checkout)
> Welcome to Vital App! Open your app here: https://durcle.com/app-06lv6qd7v5
>
> Add it to your home screen so it works like a regular app:
> - iPhone (Safari): tap Share, then "Add to Home Screen".
> - Android (Chrome): tap the ⋮ menu, then "Add to Home screen" or "Install app".
>
> Your progress is saved on your phone. Use the same phone and browser to keep your history.

### Bom saber
- O progresso fica salvo no aparelho (no navegador). Trocar de celular ou de navegador começa do zero.
- Depois da primeira visita, o app abre mesmo sem internet.

## Histórico de publicação
- 10/12/2026: deploy refeito depois da recarga de créditos na Netlify (os deploys anteriores ficaram parados por falta de créditos e foram apagados). Cada deploy de produção custa 15 créditos: junte as mudanças antes de publicar.

## Imagens do Vital Club (`framers-site/img/vc/`)
- `pintura-fundo.webp` (fundo do topo) e `sol-pintado.webp` (sol do topo e do selo da oferta)
- `sol-laranja.webp`: sol laranja da faixa "It's not about avoiding calories"
- `banner-comida`, `banner-intestino`, `banner-sono`: banners de módulo do Vital Club com o texto em português apagado (inpainting); os títulos em inglês ficam no HTML. Aparecem grandes em "What's in the app", com bordas em degradê para o fundo azul e animação de pixels surgindo (app.js, `[data-pixel]`). Quem pede menos movimento no sistema vê a foto direto.
- `faixa-*`: versões antigas em faixa, não usadas mais
- `jantar.webp`, `postal-tutto-passa.webp`, `postal-paisagem.webp`: galeria "Eat well, sleep well, live well" e selo postal da oferta
- Não usadas: as fotos de antes/depois do João (o Meta restringe antes/depois em anúncios e elas são de outro produto), o logo "Vital Club comunidade" e o banner "Hormônios" (o app não tem esse tema).

## Pixel da Meta e API de Conversões

- Pixel `2220169701931897` em **todas** as páginas do Vital: landing, 404, app (`/app-06lv6qd7v5`) e funil (`/meals-hoxtas615j`, `/pro-yh6qpypq0w`, `/offer-up-7m2kxq`, `/offer-dn-4tq8nw`).
- Tudo sai de um arquivo só: `framers-site/vital-pixel.js` (ID do pixel, moeda e endpoint no topo). Página nova do Vital: coloque `<script src="/vital-pixel.js" defer></script>` no `<head>`.
- Eventos: `PageView` ao abrir; `InitiateCheckout` ao clicar em qualquer link do checkout da Cakto (valor vem do `PRECO` do vital-config.js).
- Cada evento vai ao pixel e à API de Conversões com o mesmo `event_id`, então a Meta conta uma vez só.
- **API de Conversões**: função `/.netlify/functions/capi-vital`. Token configurado na Netlify em dezembro de 2026 (variável **`META_VITAL_CAPI_TOKEN`**). Sem a variável, a função responde 503. Para trocar o token:
  1. Gerenciador de Eventos > pixel 2220169701931897 > Configurações > API de Conversões > Gerar token de acesso.
  2. Netlify > site > Site configuration > Environment variables > Add variable: nome `META_VITAL_CAPI_TOKEN`, valor = o token. Marque como secreto.
  3. Faça um novo deploy (variável nova só vale depois de um deploy).
  4. Para testar: crie também `META_TEST_EVENT_CODE` com o código da aba "Testar eventos", veja os eventos chegarem e depois apague essa variável.
  - Nunca cole o token no chat nem no código.
- A compra (`Purchase`) é da Cakto: configure o mesmo pixel nas configurações do produto lá.
- O site de ofertas (/ofertas) continua com o pixel dele (1931454464880959) e a função `capi` (variável `META_CAPI_TOKEN`).

## Quiz (durcle.com/quiz)

Funil em formato de quiz, uma tela por vez, que termina na oferta. Arquivos em `framers-site/quiz/` (index.html, quiz.css, quiz.js). Preço e checkout vêm do `vital-config.js`.

1. Abertura: "Stop starting your diet every Monday."
2. Perguntas (9): objetivo (cartões com foto), idade (roleta), quantas vezes recomeçou a dieta, hora de acordar, hora de dormir, ultraprocessados por dia, copos de água, energia às 15h.
3. "You're not alone." (passa sozinha)
4. "This is your life in weeks": grade de 80 anos com as semanas já vividas, as perdidas em dietas (estimativa de 3 semanas por recomeço, marcada na tela) e as que ainda faltam.
5. Número grande em tela laranja, calculado das respostas: horas de sono perdidas por ano (se dorme menos de 7 h), senão ultraprocessados por ano, senão copos de água a menos.
6. "Here's what your routine costs you": 4 cartões com as contas (ou um ✓ quando a pessoa já está bem).
7. "It's not your fault" (dado: ultraprocessados são mais da metade das calorias nos EUA, CDC 2025).
8. Tabela "Vital isn't another diet app".
9. "With more energy, what would you do first?" (várias escolhas, com fotos).
10. "Lock it in": segurar o sol por 1,8 s para se comprometer → evento `Lead`.
11. "Cheers to a better you" → "Building your Vital plan" (0→100% com o plano da pessoa).
12. Oferta: plano personalizado (acordar, apagar a luz = acordar − 8 h, água, plantas, objetivo), print do app, preço e 2 botões de checkout → evento `ViewContent` ao abrir e `InitiateCheckout` no clique.

Todas as contas usam só as respostas da pessoa. Não há depoimentos nem números de usuários: entram quando existirem de verdade.
O botão voltar (do quiz e do celular) volta uma pergunta; as telas que passam sozinhas são puladas.

## Anticlone (16/12/2026)
- As páginas, scripts e CSS do Vital (menos o app pago e /ofertas) têm camadas anticlone embutidas e embaralhadas. No durcle.com, www.durcle.com e *--fframers.netlify.app elas não fazem nada.
- Num domínio pirata: o visitante vai para a mesma página no durcle.com, todo link de checkout vira o oficial da Cakto e o servidor registra o clone.
- Registro: função `/.netlify/functions/anticlone`, que guarda cada clone no Netlify Blobs (loja `anticlone`, chaves `clone/<domínio>`). O OpenBot (agente Anticlone) confere a cada 3 horas e avisa o dono com print.
- **Ao editar uma página:** não apague os blocos `<script>(function(){try{var _...` do topo e do fim, nem as linhas finais dos .js e .css. Para gerar de novo a partir de um original limpo: `node fonte/build.mjs` na pasta `Shared/vital-app/anticlone-rascunho` (veja `anticlone-v1.md`).
- CAPI: a função `capi-vital` agora também aceita a variável `META_CAPI_TOKEN_VITAL` (nome que está no painel).
