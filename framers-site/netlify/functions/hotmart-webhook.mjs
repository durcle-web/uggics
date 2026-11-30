// POST /api/hotmart-webhook (encaminhado pelo _redirects) — a Hotmart avisa aqui quando uma compra é aprovada,
// e este endpoint envia o evento "Purchase" à API de Conversões da Meta.
//
// É o jeito mais confiável de contar vendas: vem direto da Hotmart (servidor para
// servidor), não depende do navegador do cliente.
//
// Para ligar: preencha HOTMART_HOTTOK e as variáveis da Meta na Netlify
// (.env.example) e cadastre a URL deste endpoint na Hotmart (veja CAPI.md).

import { isConfigured, sha256, hashPhone, safeEqual, compact, sendToMeta, json } from "../lib/meta.mjs";

// === PREENCHA/CONFIRA ======================================================
// Página registrada como origem da venda.
const SITE_URL = process.env.SITE_URL || "https://durcle.com/";
// Eventos da Hotmart que contam como compra.
const PURCHASE_EVENTS = new Set(["PURCHASE_APPROVED"]);
// Os nomes dos campos abaixo seguem o formato do webhook da Hotmart. CONFIRA no
// painel da Hotmart (Ferramentas > Webhook > ver exemplo de payload) e ajuste se
// a sua versão tiver nomes diferentes.
// ===========================================================================

const pick = (obj, path) => path.split(".").reduce((o, k) => (o && typeof o === "object" ? o[k] : undefined), obj);

export default async (req) => {
  const HOTTOK = process.env.HOTMART_HOTTOK; // token secreto que a Hotmart envia em cada aviso

  if (req.method !== "POST") return json(405, { error: "method_not_allowed" });
  if (!HOTTOK || !isConfigured()) return json(503, { error: "not_configured" });

  let body;
  try {
    const text = await req.text();
    if (text.length > 100000) return json(400, { error: "bad_body" });
    body = JSON.parse(text);
  } catch (e) {
    return json(400, { error: "bad_body" });
  }
  if (!body || typeof body !== "object") return json(400, { error: "bad_body" });

  // 1) Autenticação: só aceita avisos com o token certo.
  const sent = req.headers.get("x-hotmart-hottok") || body.hottok;
  if (!safeEqual(String(sent || ""), HOTTOK)) return json(401, { error: "unauthorized" });

  // 2) Só compra aprovada vira "Purchase". O resto é ignorado (200 para a Hotmart não reenviar).
  if (!PURCHASE_EVENTS.has(String(body.event || ""))) return json(200, { ignored: true });

  const buyer = pick(body, "data.buyer") || {};
  const transaction = pick(body, "data.purchase.transaction");
  const value = Number(pick(body, "data.purchase.price.value"));
  const currency = pick(body, "data.purchase.price.currency_value") || pick(body, "data.purchase.price.currency_code");
  if (!transaction) return json(400, { error: "no_transaction" });

  const [firstName, ...rest] = String(buyer.name || "").trim().split(/\s+/);

  // 3) Dados do comprador: sempre em hash (SHA-256), nunca em texto puro.
  const userData = compact({
    em: sha256(buyer.email),
    ph: hashPhone(buyer.checkout_phone || buyer.phone),
    fn: sha256(firstName),
    ln: sha256(rest.join(" ")),
    country: sha256(pick(buyer, "address.country_iso")),
  });

  const event = {
    event_name: "Purchase",
    event_time: Math.floor(Date.now() / 1000),
    // ID estável por venda: se a Hotmart reenviar o aviso, a Meta não conta duas vezes.
    event_id: `purchase_${String(transaction).slice(0, 80)}`,
    event_source_url: SITE_URL,
    action_source: "website",
    user_data: userData,
    custom_data: compact({
      value: Number.isFinite(value) ? value : undefined,
      currency: currency ? String(currency).toUpperCase().slice(0, 3) : undefined,
      content_name: "Glow Up Challenge",
      content_type: "product",
      content_ids: ["glow-up-challenge"],
    }),
  };

  try {
    await sendToMeta([event]);
    return json(200, { ok: true });
  } catch (err) {
    console.error("hotmart_webhook_error", err && err.status ? err.status : "network");
    // 5xx faz a Hotmart tentar de novo mais tarde.
    return json(502, { error: "upstream_error" });
  }
};
