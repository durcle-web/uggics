// POST /api/hotmart-webhook — a Hotmart avisa aqui quando uma compra é aprovada,
// e este endpoint envia o evento "Purchase" à API de Conversões da Meta.
//
// É o jeito mais confiável de contar vendas: vem direto da Hotmart (servidor para
// servidor), não depende do navegador do cliente.
//
// Para ligar: preencha HOTMART_HOTTOK e as variáveis da Meta (.env.example) e
// cadastre a URL deste endpoint na Hotmart (veja CAPI.md).

const { isConfigured, sha256, hashPhone, safeEqual, compact, sendToMeta } = require("./_meta");

const HOTTOK = process.env.HOTMART_HOTTOK; // token secreto que a Hotmart envia em cada aviso

// === PREENCHA/CONFIRA ======================================================
// Página que será registrada como origem da venda.
const SITE_URL = process.env.SITE_URL || "https://durcle.com/";
// Eventos da Hotmart que contam como compra.
const PURCHASE_EVENTS = new Set(["PURCHASE_APPROVED"]);
// Os nomes dos campos abaixo seguem o formato do webhook da Hotmart. CONFIRE no
// painel da Hotmart (Ferramentas > Webhook > ver exemplo de payload) e ajuste se
// a sua versão tiver nomes diferentes.
// ===========================================================================

function pick(obj, path) {
  return path.split(".").reduce((o, k) => (o && typeof o === "object" ? o[k] : undefined), obj);
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "method_not_allowed" });
  if (!HOTTOK || !isConfigured()) return res.status(503).json({ error: "not_configured" });

  // 1) Autenticação: só aceita avisos com o token certo.
  const header = req.headers["x-hotmart-hottok"];
  const sent = (Array.isArray(header) ? header[0] : header) || (req.body && req.body.hottok);
  if (!safeEqual(String(sent || ""), HOTTOK)) return res.status(401).json({ error: "unauthorized" });

  const body = req.body && typeof req.body === "object" ? req.body : {};

  // 2) Só compra aprovada vira "Purchase". O resto é ignorado (responde 200 para a Hotmart não reenviar).
  if (!PURCHASE_EVENTS.has(String(body.event || ""))) return res.status(200).json({ ignored: true });

  const buyer = pick(body, "data.buyer") || {};
  const transaction = pick(body, "data.purchase.transaction");
  const value = Number(pick(body, "data.purchase.price.value"));
  const currency = pick(body, "data.purchase.price.currency_value") || pick(body, "data.purchase.price.currency_code");
  if (!transaction) return res.status(400).json({ error: "no_transaction" });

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
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("hotmart_webhook_error", err && err.status ? err.status : "network");
    // 5xx faz a Hotmart tentar de novo mais tarde.
    return res.status(502).json({ error: "upstream_error" });
  }
};
