// POST /api/capi (a Netlify encaminha para /.netlify/functions/capi pelo _redirects) — recebe eventos do navegador e os repassa à API de Conversões da Meta.
//
// O navegador manda só o que ele sabe (nome do evento, event_id, cookies _fbp/_fbc).
// IP e user-agent são lidos aqui, do próprio pedido. O token fica só no servidor.
//
// Para ligar: preencha as variáveis na Netlify (veja .env.example e CAPI.md) e
// troque CAPI_ENDPOINT por "/api/capi" em glowup/app.js.

import { isConfigured, compact, sendToMeta, json } from "../lib/meta.mjs";

// === PREENCHA/CONFIRA ======================================================
// Domínios que podem chamar este endpoint (variável ALLOWED_ORIGINS, separados por vírgula).
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || "https://durcle.com")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

// Eventos aceitos. Qualquer outro nome é recusado.
const ALLOWED_EVENTS = new Set(["PageView", "ViewContent", "InitiateCheckout", "ClickCTA"]);
// ===========================================================================

// Só estas chaves de custom_data passam. O resto é descartado.
const ALLOWED_CUSTOM_KEYS = new Set(["content_name", "content_type", "content_ids", "cta_location", "value", "currency"]);

const FB_COOKIE = /^fb\.\d\.\d{10,13}\.[A-Za-z0-9_-]{1,200}$/; // formato de _fbp e _fbc

const originAllowed = (origin) => Boolean(origin) && ALLOWED_ORIGINS.includes(origin);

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

export default async (req, context) => {
  const origin = req.headers.get("origin");
  const cors = originAllowed(origin)
    ? {
        "Access-Control-Allow-Origin": origin,
        Vary: "Origin",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      }
    : {};

  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (req.method !== "POST") return json(405, { error: "method_not_allowed" }, cors);

  if (!isConfigured()) return json(503, { error: "not_configured" }, cors);
  if (!originAllowed(origin)) return json(403, { error: "forbidden_origin" });

  // Corpo pequeno e JSON válido.
  let b;
  try {
    const text = await req.text();
    if (text.length > 4000) return json(400, { error: "bad_body" }, cors);
    b = JSON.parse(text);
  } catch (e) {
    return json(400, { error: "bad_body" }, cors);
  }
  if (!b || typeof b !== "object") return json(400, { error: "bad_body" }, cors);

  const eventName = b.event_name;
  if (typeof eventName !== "string" || !ALLOWED_EVENTS.has(eventName)) {
    return json(400, { error: "event_not_allowed" }, cors);
  }
  // event_id é obrigatório: é ele que deduplica navegador e servidor.
  if (typeof b.event_id !== "string" || b.event_id.length < 8 || b.event_id.length > 100) {
    return json(400, { error: "bad_event_id" }, cors);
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
  if (!sourceUrl) return json(400, { error: "bad_source_url" }, cors);

  // IP do visitante: a Netlify entrega em context.ip.
  const ip = (context && context.ip) || req.headers.get("x-nf-client-connection-ip") || undefined;

  // user_data: só o que o servidor consegue provar. Sem e-mail/telefone aqui:
  // esta página não coleta dados pessoais antes da compra.
  const userData = compact({
    client_ip_address: ip,
    client_user_agent: req.headers.get("user-agent") || undefined,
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
    return new Response(null, { status: 204, headers: cors });
  } catch (err) {
    // Log mínimo, sem dados pessoais nem token.
    console.error("capi_error", eventName, err && err.status ? err.status : "network");
    return json(502, { error: "upstream_error" }, cors);
  }
};
