# API de Conversões (CAPI) — Glow Up Challenge

Pixel novo: **2102244953731891**.

## O que já está feito

- O pixel `2102244953731891` está instalado nas 5 páginas (`/en`, `/uk`, `/es`, `/in`, `/it`), no navegador (`glowup/app.js`) e no `<noscript>`.
- Os dois pixels antigos (`1817580416258631` e `1525335515584061`) **continuam** na lista. Para mandar o Glow Up só ao pixel novo, deixe apenas `2102244953731891` na lista `PIXELS` no topo de `glowup/app.js`.
- Cada evento do navegador já sai com um **`event_id`** único. É ele que permite à Meta contar uma vez só quando o mesmo evento chega pelo navegador e pelo servidor.
- Existe um **esqueleto do servidor pronto, desligado**: `api/capi.js`, `api/hotmart-webhook.js` e `api/_meta.js`. Nada é enviado à Meta até você preencher as variáveis abaixo.

## O que você preenche

| Onde | Variável | O que é | Segredo? |
|---|---|---|---|
| Painel da hospedagem | `META_CAPI_TOKEN` | Token de acesso da API de Conversões | **SIM** |
| Painel da hospedagem | `HOTMART_HOTTOK` | Token do webhook da Hotmart | **SIM** |
| Painel da hospedagem | `META_PIXEL_ID` | `2102244953731891` | não |
| Painel da hospedagem | `ALLOWED_ORIGINS` | `https://durcle.com` (domínios que podem chamar o endpoint) | não |
| Painel da hospedagem | `META_TEST_EVENT_CODE` | Código da aba "Testar eventos". Só nos testes | não |
| Painel da hospedagem | `META_GRAPH_VERSION` | Versão da Graph API (padrão `v23.0`; confira a vigente) | não |
| Painel da hospedagem | `SITE_URL` | Página registrada nas vendas | não |
| `glowup/app.js` | `CAPI_ENDPOINT` | Troque `""` por `"/api/capi"` quando o servidor estiver pronto | não |

O modelo das variáveis está em `.env.example`. **Não coloque valores reais nele e não os envie ao Git.** O `.gitignore` já bloqueia `.env`.

## Passo a passo

1. **Gerar o token.** Gerenciador de Eventos da Meta → seu pixel → Configurações → API de Conversões → *Gerar token de acesso*. Copie e guarde só no painel da hospedagem.
2. **Cadastrar as variáveis** na hospedagem (Vercel: Settings → Environment Variables), conforme a tabela. Marque como *Sensitive* as duas que são segredo.
3. **Publicar o site.** A pasta `api/` vira funções no servidor (o esqueleto foi escrito para a **Vercel**; veja "Se não for Vercel" abaixo).
4. **Testar sem sujar os dados.** Na aba *Testar eventos* da Meta, copie o código e coloque em `META_TEST_EVENT_CODE`. Teste:
   ```bash
   curl -i -X POST https://SEU-DOMINIO/api/capi \
     -H 'Origin: https://durcle.com' -H 'Content-Type: application/json' \
     -d '{"event_name":"PageView","event_id":"teste-12345678","event_time":'"$(date +%s)"',"event_source_url":"https://durcle.com/en"}'
   ```
   Resposta esperada: `204`. O evento deve aparecer em *Testar eventos*.
5. **Ligar o navegador.** Em `glowup/app.js`, troque `CAPI_ENDPOINT = ""` por `"/api/capi"`. Abra `/en`, e confirme na Meta que os eventos aparecem **uma vez só** como "Navegador e servidor" (deduplicados).
6. **Ligar as vendas (Purchase).** Na Hotmart: Ferramentas → Webhook → nova configuração → URL `https://SEU-DOMINIO/api/hotmart-webhook`, evento *Compra aprovada*. Copie o *hottok* para `HOTMART_HOTTOK`. Faça uma compra de teste.
7. **Apagar `META_TEST_EVENT_CODE`** quando terminar os testes.

## Quais eventos vão para o servidor

| Evento | Origem | Dedup |
|---|---|---|
| `PageView` | Navegador → `/api/capi` | `event_id` igual no pixel e no servidor |
| `ViewContent` | Navegador → `/api/capi` | idem |
| `ClickCTA` (personalizado) | Navegador → `/api/capi` | idem |
| `InitiateCheckout` | Navegador → `/api/capi`, só quando o overlay da Hotmart abre | idem |
| `Purchase` | **Hotmart → `/api/hotmart-webhook`** (servidor para servidor) | `purchase_<transação>`: reenvios da Hotmart não contam duas vezes |

`Scroll50`, `Scroll90` e `TimeOnPage30s` ficam só no navegador.

## Como o esqueleto protege os dados

- **Token só no servidor.** Vem de variável de ambiente; nunca vai ao navegador, ao Git ou aos logs. É enviado no cabeçalho `Authorization`, não na URL.
- **Quem pode chamar.** `/api/capi` só responde a pedidos vindos dos domínios em `ALLOWED_ORIGINS`. O webhook só aceita pedidos com o *hottok* correto (comparação em tempo constante).
- **Lista fechada de eventos.** Só os nomes de `ALLOWED_EVENTS`. `custom_data` passa por uma lista de chaves permitidas, com limite de tamanho. O corpo do pedido tem limite de 4 KB.
- **Dados pessoais só em hash.** E-mail, telefone e nome da compra são enviados em SHA-256 (minúsculas, sem espaços), como a Meta exige. Nada em texto puro.
- **O navegador não manda IP nem user-agent.** O servidor lê os dois do próprio pedido; o navegador manda só `_fbp`/`_fbc`, validados por formato.
- **Sem eco.** Os erros da Meta não são devolvidos ao navegador, e os logs guardam só o nome do evento e o status.
- **Sem e-mail antes da compra.** A página não coleta dados pessoais antes do checkout, então `/api/capi` não aceita e-mail nem telefone.

## Recomendado, fora do código

- Ative o **limite de requisições** (*rate limit*) em `/api/*` na hospedagem (Vercel Firewall). Evita que alguém encha o endpoint de eventos falsos.
- **Revogue e gere outro token** se ele aparecer em qualquer chat, e-mail ou arquivo. Nunca cole o token no chat.
- **Consentimento (LGPD/GDPR).** `/es`, `/it` e `/uk` atendem a Europa. Enviar IP e user-agent ao servidor da Meta, além do pixel, exige base legal e, em geral, aviso de cookies. As páginas hoje não têm aviso de cookies. Consulte quem cuida da conformidade antes de divulgar nesses países.
- **Atribuição das vendas (opcional).** Para a Meta casar a compra com o clique, dá para passar `_fbp`/`_fbc` ao checkout (parâmetros `src`/`sck` da Hotmart) e lê-los no webhook. Não foi feito: me peça se quiser.

## Se não for Vercel

O formato `module.exports = async (req, res)` é o da Vercel. Em **Netlify** ou **Cloudflare Pages**, a lógica é a mesma, mas a assinatura das funções muda (Netlify Functions: `exports.handler`; Cloudflare: `onRequestPost`). Me diga o provedor e eu adapto.
