# Foco de Férias: landing de vendas (para revisão)

Página única em pt-BR, mobile first, feita a partir do brief de 01/12/2026. **Não foi publicada.** Está com `noindex, nofollow`.

## Como ver no computador

Dê dois cliques em `index.html`. Os links de Termos e Privacidade também funcionam assim.

Se preferir um servidor local, dentro desta pasta: `python3 -m http.server 8098` e abra `http://127.0.0.1:8098/`.

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | A landing, com as 14 seções na ordem do brief |
| `estilo.css` | Visual (cores, Poppins nos títulos, Nunito no corpo) |
| `app.js` | Evento `InitiateCheckout` no clique dos botões de compra e barra fixa de baixo no celular |
| `termos/index.html` | Termos de uso |
| `privacidade/index.html` | Política de privacidade |
| `assets/` | As 16 PNGs do pacote, sem alteração. As 5 capas extras estão na pasta, mas não aparecem na página |
| `favicon.svg`, `favicon.png` | Estrela laranja em fundo creme |

## O que falta o Vinicius preencher

1. **Pixel da Meta.** No `<head>` do `index.html`, troque `PIXEL_ID` pelo ID do pixel. É o único lugar. Enquanto estiver `PIXEL_ID`, o navegador avisa que o ID é inválido, e isso é esperado.
2. **Domínio.** Quando definir, adicione `canonical`, `og:url` e `og:image` (há um comentário no `<head>`). Para publicar, tire o `noindex` das três páginas.
3. **Dados legais.** Termos e Privacidade não têm razão social, email, telefone, endereço nem CNPJ, como pede o brief. Há comentários HTML marcando onde entram, se você decidir colocar. A Política de privacidade cita a LGPD; a lei pede a identificação de quem controla os dados e um canal para pedidos. Hoje o texto manda o comprador usar os canais da Hubla. **Revise os dois textos legais antes de publicar**: eu escrevi com base no brief, e eles não passaram por um advogado.

## Como os botões funcionam

- Os 4 botões de compra (hero, cartão de preço, CTA final e barra fixa do celular) vão para `https://pay.hubla.com.br/YaGqssVqYVRGAlvUVnwe`, **na mesma aba**.
- No clique, a página dispara `InitiateCheckout` (Foco de Férias, product, 19,90, BRL) e segue para a Hubla depois de 0,3 segundo, para o evento sair antes da troca de página. Sem o pixel carregado, segue na hora.
- `PageView` e `ViewContent` disparam ao abrir a página, com o código do brief. Não há `Purchase` nesta página.
- O link "Pedir reembolso na Hubla" abre `https://app.hub.la/refund` em nova aba.

## Conferido antes de entregar

- **Texto visível sem hífen nem travessão** nas três páginas, incluindo alt das imagens, title e meta description.
- **Termos do brief:** TDAH e autismo só aparecem na pergunta do FAQ, com a resposta do brief. "Laudo", "terapia" e "tratamento" só aparecem no "Não é para" e nessa resposta. Nada de "comprovado", "aumenta", "30 dias", "grátis", "de R$", boleto, parcelamento, WhatsApp, contador ou depoimento.
- **Preço:** o único preço da página é R$ 19,90. Nenhum bump, upsell ou downsell aparece.
- **Rodapé:** sem email, telefone, endereço ou CNPJ.
- **Teste em navegador (celular 390 px e desktop 1280 px):**
  - os 4 botões chegam ao checkout;
  - os eventos disparam na ordem certa;
  - a página não rola para o lado;
  - as imagens carregam;
  - Termos e Privacidade abrem.

## Decisões que tomei (confira)

- **Textos:** usei os textos da seção 7 do brief sem acréscimo.
- **Legendas das folhas do "Veja mais":** as legendas de Labirinto, Código secreto e Caminho falado foram escritas a partir da tabela de imagens do brief, no mesmo formato das outras.
- **Carrossel:** as folhas aparecem num carrossel com rolagem lateral, com a folha inteira visível. O par do jogo 21, olhe e responda, fica junto num só cartão. As outras três folhas ficam em "Veja mais folhas".
- **Seção da rotina:** traz o Quadro de Estrelas e o Plano de 4 Semanas da Trilha A.
- **Barra de baixo no celular:** mostra "R$ 19,90" e o botão "Quero o Foco de Férias". O preço já está ao lado, por isso o botão não repete o valor.
- **Enfeites:** as formas vazadas (círculo, estrela, quadrado) aparecem só no hero e no CTA final. No celular, os do CTA final ficam escondidos para não encostar no texto.
- **Local da pasta:** a página está em `foco-de-ferias/`, na raiz do repositório, **fora** da pasta `framers-site/` que a Netlify publica. Assim ela não vai ao ar com o deploy do durcle.com.
