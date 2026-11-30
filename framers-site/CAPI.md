# API de Conversões (CAPI) — Glow Up Challenge (Netlify)

Pixel novo: **2102244953731891**.

## O que já está feito

- O pixel `2102244953731891` está instalado nas 5 páginas (`/en`, `/uk`, `/es`, `/in`, `/it`), no navegador (`glowup/app.js`) e no `<noscript>`.
- Os dois pixels antigos (`1817580416258631` e `1525335515584061`) **continuam** na lista. Para mandar o Glow Up só ao pixel novo, deixe apenas `2102244953731891` na lista `PIXELS` no topo de `glowup/app.js`.
- Cada evento do navegador já sai com um **`event_id`** único. É ele que permite à Meta contar uma vez só quando o mesmo evento chega pelo navegador e pelo servidor.
- Existem **duas Netlify Functions prontas, desligadas**: `netlify/functions/capi.mjs` (eventos do navegador) e `netlify/functions/hotmart-webhook.mjs` (vendas). O código de apoio está em `netlify/lib/meta.mjs`. Nada é enviado à Meta até você preencher as variáveis abaixo.
- `_redirects` já encaminha `/api/capi` e `/api/hotmart-webhook` para as funções. O `.gitignore` já bloqueia `.env`.

## O que você preenche

Na Netlify: **Site configuration → Environment variables → Add a variable**.

| Variável | O que é | Segredo? |
|---|---|---|
| `META_CAPI_TOKEN` | Token de acesso da API de Conversões | **SIM** |
| `HOTMART_HOTTOK` | Token do webhook da Hotmart | **SIM** |
| `META_PIXEL_ID` | `2102244953731891` | não |
| `ALLOWED_ORIGINS` | `https://durcle.com` (domínios que podem chamar `/api/capi`) | não |
| `META_TEST_EVENT_CODE` | Código da aba "Testar eventos". Só nos testes | não |
| `META_GRAPH_VERSION` | Versão da Graph API (padrão `v23.0`; confira a vigente) | não |
| `SITE_URL` | Página registrada nas vendas (padrão `https://durcle.com/`) | não |

Nas duas variáveis que são segredo, marque **Contains secret values** e deixe o escopo em **Functions** (e *Runtime*), sem *Builds*. Assim o valor fica oculto depois de salvo.

No arquivo `glowup/app.js` você muda uma linha: `CAPI_ENDPOINT = ""` → `CAPI_ENDPOINT = "/api/capi"` (passo 5).

O modelo das variáveis está em `.env.example`. **Não coloque valores reais nele e não os envie ao Git.**

## Passo a passo

1. **Gerar o token.** Gerenciador de Eventos da Meta → seu pixel → Configurações → API de Conversões → *Gerar token de acesso*. Copie e guarde só no painel da Netlify.
2. **Cadastrar as variáveis** na Netlify, conforme a tabela.
3. **Conferir como o site é publicado.** As funções só sobem com **deploy pelo Git** (ou pela CLI `netlify deploy`). Arrastar a pasta no painel **não** publica funções. No painel, em *Build & deploy → Continuous deployment*, o **Base directory** deve ser `framers-site` (é onde estão o `netlify.toml` e a pasta `netlify/`). Depois, faça **Deploys → Trigger deploy → Clear cache and deploy site**, porque variáveis novas só valem em deploys novos.
4. **Testar sem sujar os dados.** Na aba *Testar eventos* da Meta, copie o código e coloque em `META_TEST_EVENT_CODE` (novo deploy). Teste:
   ```bash
   curl -i -X POST https://SEU-DOMINIO/api/capi \
     -H 'Origin: https://durcle.com' -H 'Content-Type: application/json' \
     -d '{"event_name":"PageView","event_id":"teste-12345678","event_time":'"$(date +%s)"',"event_source_url":"https://durcle.com/en"}'
   ```
   Resposta esperada: `204`. O evento deve aparecer em *Testar eventos*. Se vier `503`, falta variável (ou faltou o deploy depois de criá-la).
5. **Ligar o navegador.** Em `glowup/app.js`, troque `CAPI_ENDPOINT = ""` por `"/api/capi"`. Abra `/en` e confirme na Meta que os eventos aparecem **uma vez só** como "Navegador e servidor" (deduplicados).
6. **Ligar as vendas (Purchase).** Na Hotmart: Ferramentas → Webhook → nova configuração → URL `https://SEU-DOMINIO/api/hotmart-webhook`, evento *Compra aprovada*. Copie o *hottok* para `HOTMART_HOTTOK`. Faça uma compra de teste.
7. **Apagar `META_TEST_EVENT_CODE`** quando terminar os testes (e fazer novo deploy).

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
- **O navegador não manda IP nem user-agent.** O servidor lê os dois do próprio pedido (IP vem de `context.ip` da Netlify); o navegador manda só `_fbp`/`_fbc`, validados por formato.
- **Sem eco.** Os erros da Meta não são devolvidos ao navegador, e os logs guardam só o nome do evento e o status.
- **Sem e-mail antes da compra.** A página não coleta dados pessoais antes do checkout, então `/api/capi` não aceita e-mail nem telefone.
- **Arquivos internos escondidos.** `_redirects` devolve 404 para `/netlify/*`, `/CAPI.md` e `/.env.example`, para o código das funções e este guia não ficarem públicos.

## Recomendado, fora do código

- **Limite de requisições (*rate limit*).** Evita que alguém encha `/api/capi` de eventos falsos. A Netlify oferece regras de rate limit para funções; me peça e eu configuro, ou veja *Rate limiting* na documentação da Netlify.
- **Revogue e gere outro token** se ele aparecer em qualquer chat, e-mail ou arquivo. Nunca cole o token no chat.
- **Consentimento (LGPD/GDPR).** `/es`, `/it` e `/uk` atendem a Europa. Enviar IP e user-agent ao servidor da Meta, além do pixel, exige base legal e, em geral, aviso de cookies. As páginas hoje não têm aviso de cookies. Consulte quem cuida da conformidade antes de divulgar nesses países.
- **Atribuição das vendas (opcional).** Para a Meta casar a compra com o clique, dá para passar `_fbp`/`_fbc` ao checkout (parâmetros `src`/`sck` da Hotmart) e lê-los no webhook. Não foi feito: me peça se quiser.

## Se algo não funcionar

| Sintoma | Causa provável |
|---|---|
| `503 not_configured` | Falta `META_CAPI_TOKEN`/`META_PIXEL_ID` (ou `HOTMART_HOTTOK` no webhook), ou faltou novo deploy depois de criá-las |
| `404` em `/api/capi` | O site foi publicado por arrastar a pasta (sem funções), ou o *Base directory* não é `framers-site` |
| `403 forbidden_origin` | O domínio que chama não está em `ALLOWED_ORIGINS` |
| `502 upstream_error` | A Meta recusou: token errado/expirado, pixel errado ou versão da Graph API antiga. Veja o log da função na Netlify (Logs → Functions) |
| Eventos não aparecem em "Testar eventos" | `META_TEST_EVENT_CODE` errado ou ausente, ou o evento foi recusado (veja `502`) |
