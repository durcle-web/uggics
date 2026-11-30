// POST /api/capi — recebe eventos do navegador e os repassa à API de Conversões da Meta.
//
// O navegador manda só o que ele sabe (nome do evento, event_id, cookies _fbp/_fbc).
// IP e user-agent são lidos aqui, do próprio pedido. O token fica só no servidor.
//
// Para ligar: preencha as variáveis (veja .env.example e CAPI.md) e troque
// CAPI_ENDPOINT por "/api/capi" em glowup/app.js.

const { isConfigured, compact, sendToMeta } = require("./_meta");

// === PREENCHA/CONFIRA ======================================================
// Domínios que podem chamar este endpoint (separe por vírgula na variável ALLOWED_ORIGINS).
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || "https://durcle.com")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

// Eventos aceitos. Qualquer outro nome é recusado.
const ALLOWED_EVENTS = new Set(["PageView", "ViewContent", "InitiateCheckout", "ClickCTA"]);
// Eventos que não são padrão da Meta vão como personalizados, sem mudar o nome.
// ===========================================================================

// Só estas chaves de custom_data passam. O resto é descartado.
const ALLOWED_CUSTOM_KEYS = new Set(["content_name", "content_type", "content_ids", "cta_location", "value", "currency"]);

const FB_COOKIE = /^fb\.\d\.\d{10,13}\.[A-Za-z0-9_-]{1,200}$/; // formato de _fbp e _fbc

function originAllowed(origin) {
  return Boolean(origin) && ALLOWED_ORIGINS.includes(origin);
}

function cleanCustomData(input) {
  const out = {};
  if (!input || typeof input !== "object") return out;
  for (const key of Object.keys(input)) {
    if (!ALLOWED_CUSTOM_KEYS.has(key)) continue;
    const v = input[key];
    if (typeof v === "string") out[key] = v.slice(0, 120);
    else if (typeof v === "number" && Number.isFinite(v)) out[key] = v;
    else if (key === "content_ids" && Array.isArray(v)) out[key] = v.slice(0, 10).map((x) => String(x).slice(0, 60));
  }
  return out;
}

function clientIp(req) {
  const xff = req.headers["x-forwarded-for"];
  const first = (Array.isArray(xff) ? xff[0] : xff || "").split(",")[0].trim();
  return first || req.headers["x-real-ip"] || undefined;
}

module.exports = async function handler(req, res) {
  const origin = req.headers.origin;

  // CORS: só os domínios permitidos.
  if (originAllowed(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  }
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).json({ error: "method_not_allowed" });

  if (!isConfigured()) return res.status(503).json({ error: "not_configured" });
  if (!originAllowed(origin)) return res.status(403).json({ error: "forbidden_origin" });

  const b = req.body && typeof req.body === "object" ? req.body : null;
  if (!b || JSON.stringify(b).length > 4000) return res.status(400).json({ error: "bad_body" });

  const eventName = b.event_name;
  if (typeof eventName !== "string" || !ALLOWED_EVENTS.has(eventName)) {
    return res.status(400).json({ error: "event_not_allowed" });
  }
  // event_id é obrigatório: é ele que deduplica navegador e servidor.
  if (typeof b.event_id !== "string" || b.event_id.length < 8 || b.event_id.length > 100) {
    return res.status(400).json({ error: "bad_event_id" });
  }

  const now = Math.floor(Date.now() / 1000);
  let eventTime = Number(b.event_time);
  // A Meta aceita até 7 dias no passado. Fora disso (ou no futuro), usa agora.
  if (!Number.isFinite(eventTime) || eventTime > now + 60 || eventTime < now - 6 * 24 * 3600) eventTime = now;

  let sourceUrl;
  try {
    const u = new URL(String(b.event_source_url || ""));
    if (originAllowed(u.origin)) sourceUrl = u.origin + u.pathname;
  } catch (e) {}
  if (!sourceUrl) return res.status(400).json({ error: "bad_source_url" });

  // user_data: só o que o servidor consegue provar. Sem e-mail/telefone aqui:
  // esta página não coleta dados pessoais antes da compra.
  const userData = compact({
    client_ip_address: clientIp(req),
    client_user_agent: req.headers["user-agent"],
    fbp: FB_COOKIE.test(String(b.fbp || "")) ? b.fbp : undefined,
    fbc: FB_COOKIE.test(String(b.fbc || "")) ? b.fbc : undefined,
  });

  const event = {
    event_name: eventName,
    event_time: eventTime,
    event_id: b.event_id,
    event_source_url: sourceUrl,
    action_source: "website",
    user_data: userData,
    custom_data: cleanCustomData(b.custom_data),
  };

  try {
    await sendToMeta([event]);
    return res.status(204).end();
  } catch (err) {
    // Log mínimo, sem dados pessoais nem token.
    console.error("capi_error", eventName, err && err.status ? err.status : "network");
    return res.status(502).json({ error: "upstream_error" });
  }
};
