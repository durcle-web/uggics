# FRAMERS — cópia estática da landing

Cópia fiel do site ao vivo em [https://durcle.com](https://durcle.com), gerada em 28/11/2026 (America/Cuiaba) a partir do que o Lovable está servindo hoje.

Nada do texto, dos pixels, do checkout da Hotmart nem do rastreamento foi alterado. Esta pasta ainda **não foi publicada** e o DNS de `durcle.com` não foi mexido.

## O que tem aqui

Rotas (cada uma com o HTML já renderizado):

- `/` — versão em português (pt-BR), checkout via hub.la
- `/es` — espanhol, oferta FRAMERS (LATAM)
- `/en` — inglês
- `/uk` — inglês (preço em libra)
- `/it` — italiano
- `/in` — Índia
- `/clips` — outra oferta (Hotmart B102841496M)
- `/es2` — Generative Energy (Hotmart B102841496M)
- `/store` — Framers Store

Os caminhos `/assets/` e `/__l5e/` apontam para arquivos locais. Pixels da Meta (`1817580416258631` e `1525335515584061`), o overlay da Hotmart (`https://pay.hotmart.com/X105105907P?checkoutMode=2&off=lkpibdcw`) e o restante do rastreamento estão iguais ao site no ar.

## Como ver localmente

Na raiz desta pasta:

```bash
python3 -m http.server 8080
```

Abra [http://127.0.0.1:8080/es](http://127.0.0.1:8080/es).

## Publicar (quando você passar as contas)

Escolha um destes três. Em todos, a pasta raiz do projeto é esta (`framers-site`). Não precisa de build: é site estático.

### Vercel

1. Instale a CLI (`npm i -g vercel`) ou use o painel em vercel.com.
2. Na pasta, rode `vercel` (depois `vercel --prod` para produção).
3. Confirme que `/es`, `/en` e as outras rotas abrem no domínio temporário da Vercel.

O arquivo `vercel.json` já desliga a barra no final da URL, para ficar parecido com o site atual (`/es` e não `/es/`).

### Netlify

1. No painel, "Add new site" → "Deploy manually" (arraste esta pasta) ou conecte o Git.
2. Publish directory: `.` (a raiz). Não preencha comando de build.
3. O `netlify.toml` já está nesta pasta.

### Cloudflare Pages

1. No painel da Cloudflare, Workers & Pages → Create → Pages.
2. Envie esta pasta ("Upload assets") ou conecte o Git.
3. Build command: vazio. Output directory: `/` (raiz).
4. Os arquivos `_redirects` e `_headers` valem também aqui.

### Apontar durcle.com

Faça isso só depois de o deploy novo estar no ar e de você conferir `/es` no domínio temporário do provedor.

1. No provedor (Vercel, Netlify ou Cloudflare Pages), adicione o domínio customizado `durcle.com` (e `www` se quiser).
2. O painel vai mostrar o CNAME ou os IPs. Troque o DNS do `durcle.com` para esses registros.
3. Espere o SSL ficar ativo e teste `https://durcle.com/es` com `?country=CO` (e CL, AR, DOP).
4. Só então aponte o tráfego dos anúncios, se a URL base continuar sendo `durcle.com/es`.

Enquanto o DNS não muda, o site atual no Lovable segue no ar.

## Editar com Claude Code

Abra esta pasta no Claude Code (`claude` no terminal, ou "Open folder").

O código-fonte original do Vite/React **não veio no bundle publicado**: não há source maps. Então esta cópia é o HTML já renderizado + os JS/CSS minificados. Dá para editar textos no `es/index.html` (e nos outros idiomas), CSS em `assets/styles-7eGIxT5O.css` e, com mais cuidado, os bundles em `assets/`.

Para ter um projeto editável de verdade (componentes, textos por idioma, etc.), o caminho melhor é exportar o projeto no próprio Lovable (sync com GitHub ou download) e abrir essa pasta no Claude Code. Quando você passar essa conta, dá para trocar esta cópia estática pelo fonte.

## O que ficou de fora (de propósito ou por limite)

- Capas dos jogos continuam vindo da CDN da Steam (`shared.akamai.steamstatic.com`).
- As fontes Urbanist, Inter, DM Sans e Roboto Slab continuam no Google Fonts, como no site ao vivo. As fontes DIN (primeira parte) estão locais.
- A imagem de Open Graph de `/es2` continua no R2 do Lovable. Há uma cópia de backup em `__external/r2/es2-og.png`, sem trocar a URL do HTML.
- O script de eventos do Lovable (`/__l5e/events...js`) segue no HTML. Fora do Lovable, as chamadas de telemetria dele podem falhar. Isso não afeta o pixel da Meta nem o checkout.
- As tags canonical e hreflang ainda apontam para `framers.lovable.app`, como no site atual.
