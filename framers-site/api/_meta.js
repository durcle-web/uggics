// Utilidades compartilhadas da API de Conversões da Meta.
// Arquivos que começam com "_" não viram rota na Vercel.
//
// SEGURANÇA: o token vem só de variável de ambiente (painel da hospedagem).
// Nunca escreva o token neste arquivo, no navegador nem no Git.

const crypto = require("crypto");

const PIXEL_ID = process.env.META_PIXEL_ID; // 2102244953731891
const ACCESS_TOKEN = process.env.META_CAPI_TOKEN; // gerado no Gerenciador de Eventos da Meta
const GRAPH_VERSION = process.env.META_GRAPH_VERSION || "v23.0"; // confira a versão vigente na documentação da Meta
const TEST_EVENT_CODE = process.env.META_TEST_EVENT_CODE || ""; // só durante testes

function isConfigured() {
  return Boolean(PIXEL_ID && ACCESS_TOKEN);
}

/** SHA-256 em minúsculas, como a Meta exige para dados pessoais. Retorna undefined se vazio. */
function sha256(value) {
  if (value === undefined || value === null) return undefined;
  const v = String(value).trim().toLowerCase();
  if (!v) return undefined;
  return crypto.createHash("sha256").update(v).digest("hex");
}

/** Telefone: só dígitos, com código do país (ex.: 5565999998888). */
function hashPhone(value) {
  if (!value) return undefined;
  const digits = String(value).replace(/\D/g, "");
  return digits ? sha256(digits) : undefined;
}

/** Comparação em tempo constante (evita ataque de tempo ao conferir segredos). */
function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string") return false;
  const ha = crypto.createHash("sha256").update(a).digest();
  const hb = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(ha, hb);
}

/** Remove chaves vazias para não enviar lixo à Meta. */
function compact(obj) {
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v !== undefined && v !== null && v !== "") out[k] = v;
  }
  return out;
}

/** Envia uma lista de eventos à API de Conversões. Lança erro sem expor token nem dados pessoais. */
async function sendToMeta(events) {
  const body = { data: events };
  if (TEST_EVENT_CODE) body.test_event_code = TEST_EVENT_CODE;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(`https://graph.facebook.com/${GRAPH_VERSION}/${PIXEL_ID}/events`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // Token no cabeçalho (não na URL) para não aparecer em logs.
        Authorization: `Bearer ${ACCESS_TOKEN}`,
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    if (!res.ok) {
      // Registra só o status. Nunca registre o corpo enviado nem o token.
      const err = new Error(`Meta CAPI respondeu ${res.status}`);
      err.status = res.status;
      throw err;
    }
  } finally {
    clearTimeout(timer);
  }
}

module.exports = { isConfigured, sha256, hashPhone, safeEqual, compact, sendToMeta };
